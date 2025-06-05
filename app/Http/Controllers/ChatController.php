<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Actividad;
use Gemini\Laravel\Facades\Gemini;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Cache;
use Smalot\PdfParser\Parser;

class ChatController extends Controller
{
    // Constantes para configuración
    const PDF_CACHE_TTL = 86400; // 24 horas en segundos
    const MAX_PDF_CHARS = 1000; // Máximo de caracteres a extraer por PDF
    const MAX_PDFS_PER_BATCH = 5; // Número máximo de PDFs a procesar en un lote

    public function generateReport(Request $request)
    {
        Log::info("ChatController::generateReport iniciado");
        $userId = Auth::id();
        $programaActivo = session('programa_id', '1'); // Programa activo en sesión
        $actividadId = 24; // Se usará la actividad ACTUAR con ID 1

        Log::info("Programa activo: " . $programaActivo);
        Log::info("Actividad ACTUAR ID: " . $actividadId);

        // Recuperar la actividad con su relación, filtrando por el programa activo
        $activities = Actividad::with(['actividadSemestres' => function ($query) use ($userId, $actividadId, $programaActivo) {
            $query->where('user_id', $userId)
                  ->where('actividad_id', $actividadId)
                  ->where('programa_id', $programaActivo)
                  ->select('id', 'actividad_id', 'semestre', 'realizado', 'archivo');
        }])->where('id', $actividadId)->get(['id', 'nombre', 'ciclo']);

        if ($activities->isEmpty()) {
            Log::error("No se encontró la actividad con ID: " . $actividadId);
            return response()->json(['error' => 'Actividad no encontrada'], 404);
        }

        $actividad = $activities->first();
        Log::info("Cantidad de registros en actividadSemestres: " . $actividad->actividadSemestres->count());

        // Si no se encontró registro en actividad_semestre, crearlo automáticamente
        if ($actividad->actividadSemestres->isEmpty()) {
            Log::info("No se encontró registro en actividadSemestres, se crea automáticamente.");
            $actividadSemestre = \App\Models\ActividadSemestre::firstOrCreate(
                [
                    'actividad_id' => $actividad->id,
                    'user_id'      => $userId,
                    'semestre'     => 'General',
                    'programa_id'  => $programaActivo,
                ],
                [
                    'realizado' => false,
                    'archivo'   => ''
                ]
            );
            // Volver a recargar la relación para incluir el registro creado
            $actividad->load('actividadSemestres');
        }

        // Verificar si ya existe un resumen guardado
        $existingSummary = $actividad->actividadSemestres->pluck('archivo')->filter()->first();
        if ($existingSummary) {
            Log::info("Resumen existente encontrado: " . substr($existingSummary, 0, 100) . '...');
            return response()->json(['summary' => $existingSummary]);
        }

        // AQUÍ COMIENZA LA MEJORA - Recopilar información de todos los ciclos PHVA
        // 1. Obtener todas las actividades del usuario organizadas por ciclo
        $allCycleData = $this->getAllCycleData($userId, $programaActivo);
        Log::info("Se recopilaron datos de " . count($allCycleData) . " ciclos PHVA");

        // 2. Construir el prompt para Gemini con toda la información recopilada
        $prompt = $this->buildComprehensivePrompt($allCycleData, $programaActivo);
        Log::info("Prompt completo generado");

        try {
            // 3. Generar el informe con Gemini usando la implementación personalizada para la API v1beta
            $generatedText = $this->generateGeminiContent($prompt);
            Log::info("Respuesta de Gemini recibida: " . substr($generatedText, 0, 100) . "...");

            // Si Gemini retorna cadena vacía, usar resumen por defecto para fines de diagnóstico
            if (empty($generatedText)) {
                $generatedText = "Resumen generado por defecto para el programa activo.";
                Log::warning("Gemini retornó contenido vacío, usando resumen por defecto.");
            }

            // Guardar el resumen generado en la BD: actualizar el registro en actividad_semestre
            foreach ($actividad->actividadSemestres as $actividadSemestre) {
                if (empty($actividadSemestre->archivo)) {
                    $actividadSemestre->archivo = $generatedText;
                    $actividadSemestre->save();
                    Log::info("Resumen guardado en actividad_semestre, ID: " . $actividadSemestre->id);
                }
            }

            return response()->json(['summary' => $generatedText]);
        } catch (\Exception $e) {
            Log::error("Error generating summary: " . $e->getMessage());
            return response()->json(['error' => 'Error generating summary'], 500);
        }
    }

    /**
     * Recopila todos los datos de las actividades de los ciclos PHVA para el usuario actual
     * 
     * @param int $userId ID del usuario
     * @param int $programaId ID del programa activo
     * @return array Datos estructurados de todas las actividades
     */
    protected function getAllCycleData($userId, $programaId)
    {
        $cycleData = [];
        
        // Obtener todas las actividades organizadas por ciclo PHVA
        $ciclos = ['PLANEAR', 'HACER', 'VERIFICAR', 'ACTUAR'];
        
        foreach ($ciclos as $ciclo) {
            // Obtener actividades del ciclo
            $actividades = Actividad::where('ciclo', $ciclo)->get(['id', 'nombre', 'descripcion', 'ciclo']);
            
            $actividadesData = [];
            
            foreach ($actividades as $actividad) {
                // Obtener registros de actividad_semestres para esta actividad
                $semestres = \App\Models\ActividadSemestre::where('actividad_id', $actividad->id)
                    ->where('user_id', $userId)
                    ->where('programa_id', $programaId)
                    ->get(['semestre', 'realizado', 'archivo']);
                
                $semestresData = [];
                
                foreach ($semestres as $semestre) {
                    $archivoContent = $this->extractPdfContent($semestre->archivo);
                    
                    $semestresData[] = [
                        'semestre' => $semestre->semestre,
                        'realizado' => $semestre->realizado,
                        'archivo' => $archivoContent
                    ];
                }
                
                $actividadesData[] = [
                    'id' => $actividad->id,
                    'nombre' => $actividad->nombre,
                    'descripcion' => $actividad->descripcion,
                    'semestres' => $semestresData
                ];
            }
            
            $cycleData[$ciclo] = $actividadesData;
        }
        
        return $cycleData;
    }
    
    /**
     * Extrae y resume el contenido de un archivo PDF
     * 
     * @param string $filePath Ruta del archivo en el storage
     * @return string Contenido extraído o mensaje informativo
     */
    protected function extractPdfContent($filePath)
    {
        if (empty($filePath)) {
            return 'No hay archivo adjunto';
        }

        // Generamos una clave única para el caché basada en la ruta del archivo y su fecha de modificación
        $cacheKey = 'pdf_content_' . md5($filePath . (Storage::disk('public')->exists($filePath) ? Storage::disk('public')->lastModified($filePath) : ''));
        
        // Intentamos obtener el contenido del caché primero
        if (Cache::has($cacheKey)) {
            return Cache::get($cacheKey);
        }
        
        // Si no está en caché, extraemos el contenido
        if (Storage::disk('public')->exists($filePath)) {
            $fullPath = Storage::disk('public')->path($filePath);
            $fileExtension = pathinfo($fullPath, PATHINFO_EXTENSION);
            
            if (strtolower($fileExtension) === 'pdf') {
                try {
                    // Instancia del parser de PDF
                    $parser = new Parser();
                    
                    // Medimos el tiempo que toma extraer el contenido
                    $startTime = microtime(true);
                    
                    // Parseamos el PDF
                    $pdf = $parser->parseFile($fullPath);
                    
                    // Extraemos el texto
                    $text = $pdf->getText();
                    
                    // Medimos tiempo total
                    $executionTime = microtime(true) - $startTime;
                    Log::info("PDF extraído en {$executionTime} segundos: " . basename($filePath));
                    
                    // Limpiamos el texto (eliminamos múltiples espacios, saltos de línea, etc.)
                    $text = preg_replace('/\s+/', ' ', $text);
                    
                    // Limitamos la cantidad de texto para no sobrecargar el prompt
                    if (strlen($text) > self::MAX_PDF_CHARS) {
                        // Tomamos los primeros párrafos (suponiendo que contienen lo más importante)
                        $text = substr($text, 0, self::MAX_PDF_CHARS) . '... [contenido truncado por longitud]';
                    }
                    
                    // Generamos un resumen básico del contenido
                    $summary = $this->summarizePdfContent($text, basename($filePath));
                    
                    // Guardamos en caché para no tener que reprocesar
                    Cache::put($cacheKey, $summary, self::PDF_CACHE_TTL);
                    
                    return $summary;
                } catch (\Exception $e) {
                    Log::error("Error al extraer contenido del PDF {$filePath}: " . $e->getMessage());
                    return "PDF adjunto (no se pudo extraer contenido): " . basename($filePath);
                }
            } else {
                return "Archivo adjunto (no es PDF): " . basename($filePath);
            }
        }
        
        return "Archivo no encontrado: " . basename($filePath);
    }

    /**
     * Genera un resumen del contenido del PDF usando Gemini
     * 
     * @param string $text Texto completo extraído del PDF
     * @param string $filename Nombre del archivo para referencia
     * @return string Resumen del contenido
     */
    protected function summarizePdfContent($text, $filename)
    {
        // Si el texto es muy corto, no necesitamos resumirlo
        if (strlen($text) < 500) {
            return "Contenido del PDF '{$filename}': " . $text;
        }
        
        try {
            // Clave de caché para este resumen
            $cacheKey = 'pdf_summary_' . md5($text);
            
            // Verificamos si ya tenemos este resumen en caché
            if (Cache::has($cacheKey)) {
                return Cache::get($cacheKey);
            }
            
            // Construimos el prompt para resumir
            $prompt = "A continuación se presenta el contenido de un documento PDF: '{$filename}'. ";
            $prompt .= "Resume los puntos clave en máximo 300 palabras, manteniendo la información más relevante:\n\n";
            $prompt .= $text;
            
            // Llamamos a Gemini para resumir usando la implementación personalizada para la API v1beta
            $summary = $this->generateGeminiContent($prompt);
            
            // Si el resumen está vacío, devolvemos un mensaje informativo
            if (empty($summary)) {
                $summary = "PDF '{$filename}' adjunto (muy extenso para incluir en detalle)";
            } else {
                $summary = "Resumen del PDF '{$filename}':\n" . $summary;
            }
            
            // Guardamos el resumen en caché
            Cache::put($cacheKey, $summary, self::PDF_CACHE_TTL);
            
            return $summary;
        } catch (\Exception $e) {
            Log::error("Error al resumir PDF {$filename}: " . $e->getMessage());
            return "PDF '{$filename}' adjunto (no se pudo resumir el contenido)";
        }
    }
    
    /**
     * Construye un prompt comprensivo para la IA con toda la información recopilada
     * 
     * @param array $cycleData Datos de todos los ciclos y actividades
     * @param int $programaId ID del programa activo
     * @return string Prompt para la IA
     */
    protected function buildComprehensivePrompt($cycleData, $programaId)
    {
        // Obtener información del programa
        $programa = \App\Models\Programa::find($programaId);
        $nombrePrograma = $programa ? $programa->nombre : "Programa #".$programaId;
        
        $prompt = "Eres un profesional experimentado en análisis de procesos educativos y mejora continua basado en el ciclo PHVA (Planear, Hacer, Verificar, Actuar). ";
        $prompt .= "Se te ha solicitado generar un informe detallado para el programa \"{$nombrePrograma}\" basado en toda la información recopilada durante los ciclos PHVA. ";
        $prompt .= "A continuación, te proporciono un resumen de las actividades realizadas en cada etapa:\n\n";
        
        // Añadir información de cada ciclo
        foreach ($cycleData as $ciclo => $actividades) {
            $prompt .= "== CICLO {$ciclo} ==\n";
            
            if (empty($actividades)) {
                $prompt .= "No hay actividades registradas para este ciclo.\n\n";
                continue;
            }
            
            foreach ($actividades as $actividad) {
                $prompt .= "- ACTIVIDAD: {$actividad['nombre']}\n";
                $prompt .= "  DESCRIPCIÓN: {$actividad['descripcion']}\n";
                
                if (empty($actividad['semestres'])) {
                    $prompt .= "  No hay semestres registrados para esta actividad.\n";
                } else {
                    foreach ($actividad['semestres'] as $semestre) {
                        $prompt .= "  SEMESTRE: {$semestre['semestre']}\n";
                        $prompt .= "  ESTADO: " . ($semestre['realizado'] ? "Completado" : "Pendiente") . "\n";
                        
                        if ($semestre['archivo'] !== 'No hay archivo adjunto') {
                            $prompt .= "  CONTENIDO: {$semestre['archivo']}\n";
                        }
                    }
                }
                
                $prompt .= "\n";
            }
            
            $prompt .= "\n";
        }
        
        $prompt .= "Basado en toda esta información, genera un informe detallado que incluya:\n";
        $prompt .= "1. Un resumen ejecutivo del progreso del programa a través del ciclo PHVA\n";
        $prompt .= "2. Análisis de logros y oportunidades en cada fase\n";
        $prompt .= "3. Fortalezas y debilidades identificadas\n";
        $prompt .= "4. Recomendaciones para el próximo ciclo de mejora\n";
        $prompt .= "5. Conclusiones generales\n\n";
        $prompt .= "El informe debe ser profesional, detallado y orientado a la mejora continua del programa educativo.";
        
        return $prompt;
    }
    
    /**
     * Genera contenido usando la API de Gemini (v1beta)
     * Método personalizado para trabajar con la API gratuita de Gemini
     * 
     * @param string $prompt El texto de entrada para la generación
     * @return string El texto generado
     */
    protected function generateGeminiContent($prompt)
    {
        try {
            // Obtener la clave API y la URL base de la configuración
            $apiKey = config('gemini.api_key');
            $baseUrl = config('gemini.base_url');
            $apiVersion = config('gemini.api_version', 'v1beta');
            $model = config('gemini.model', 'gemini-2.0-flash');
            
            // Construir la URL de la API
            $url = "{$baseUrl}/{$apiVersion}/models/{$model}:generateContent?key={$apiKey}";
            
            // Preparar los datos para la solicitud
            $data = [
                'contents' => [
                    [
                        'parts' => [
                            [
                                'text' => $prompt
                            ]
                        ]
                    ]
                ],
                'generationConfig' => [
                    'temperature' => 0.7,
                    'maxOutputTokens' => 2048,
                ]
            ];
            
            // Inicializar cURL
            $ch = curl_init($url);
            
            // Configurar opciones de cURL
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_POST, true);
            curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
            curl_setopt($ch, CURLOPT_HTTPHEADER, [
                'Content-Type: application/json'
            ]);
            curl_setopt($ch, CURLOPT_TIMEOUT, config('gemini.request_timeout', 30));
            
            // Ejecutar la solicitud
            $response = curl_exec($ch);
            
            // Verificar si hubo errores
            if (curl_errno($ch)) {
                Log::error("Error de cURL en solicitud a Gemini: " . curl_error($ch));
                curl_close($ch);
                return "";
            }
            
            // Cerrar cURL
            curl_close($ch);
            
            // Decodificar la respuesta
            $responseData = json_decode($response, true);
            
            // Extraer el texto generado
            if (isset($responseData['candidates'][0]['content']['parts'][0]['text'])) {
                return $responseData['candidates'][0]['content']['parts'][0]['text'];
            } else {
                // Registrar la respuesta para depuración
                Log::error("Respuesta inesperada de Gemini: " . json_encode($responseData));
                return "";
            }
        } catch (\Exception $e) {
            Log::error("Error al generar contenido con Gemini: " . $e->getMessage());
            return "";
        }
    }
}
