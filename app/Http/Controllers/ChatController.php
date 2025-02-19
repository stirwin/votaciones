<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Actividad;
use Gemini\Laravel\Facades\Gemini;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class ChatController extends Controller
{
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
            Log::info("Resumen existente encontrado: " . $existingSummary);
            return response()->json(['summary' => $existingSummary]);
        }

        // Construir el prompt a partir de la información de la actividad
        $semestresNoRealizados = $actividad->actividadSemestres
            ->filter(function ($semestre) {
                return !$semestre->realizado;
            })
            ->pluck('semestre');

        $todosRealizados = $semestresNoRealizados->isEmpty();
        if ($todosRealizados) {
            $textoActividad = "Nombre: {$actividad->nombre}, Ciclo: {$actividad->ciclo}, Hecho: Sí en todos los semestres";
        } else {
            $textoActividad = "Nombre: {$actividad->nombre}, Ciclo: {$actividad->ciclo}, Hecho: No en los semestres " . $semestresNoRealizados->implode(', ') . ", Sí en el resto";
        }

        $prompt = "Eres un profesional experimentado en la identificación de oportunidades de mejora en la intervención de procesos en la gestión académica. Basándote en la siguiente actividad: {$textoActividad}, escribe un documento detallado de mejora considerando el programa activo.";
        Log::info("Prompt generado: " . $prompt);

        try {
            $response = Gemini::geminiPro()->generateContent($prompt);
            $generatedText = trim($response->text());
            Log::info("Respuesta de Gemini: " . $generatedText);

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
}
