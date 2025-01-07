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
        $userId = Auth::id();
        $actividadId = 24; // ID de la actividad del ciclo actuar
    
        // Obtener las actividades del usuario con sus semestres y estado de realización
        $activities = Actividad::with(['actividadSemestres' => function ($query) use ($userId, $actividadId) {
            $query->where('user_id', $userId)
                  ->where('actividad_id', $actividadId)
                  ->select('id', 'actividad_id', 'semestre', 'realizado', 'archivo');
        }])->where('id', $actividadId)->get(['id', 'nombre', 'ciclo']);
    
        // Verificar si ya existe un resumen en 'archivo'
        $existingSummary = $activities->flatMap(function ($activity) {
            return $activity->actividadSemestres->pluck('archivo');
        })->filter()->first();
    
        if ($existingSummary) {
            // Si existe un resumen, devolverlo directamente
            return response()->json(['summary' => $existingSummary]);
        }
    
        // Procesar las actividades para construir el texto descriptivo
        $actividadesTexto = $activities->map(function ($activity) {
            $semestresNoRealizados = $activity->actividadSemestres
                ->filter(function ($semestre) {
                    return !$semestre->realizado;
                })
                ->pluck('semestre');
    
            $todosRealizados = $semestresNoRealizados->isEmpty();
    
            if ($todosRealizados) {
                return "Nombre: {$activity->nombre}, Ciclo: {$activity->ciclo}, Hecho: Sí en todos los semestres";
            } else {
                return "Nombre: {$activity->nombre}, Ciclo: {$activity->ciclo}, Hecho: No en los semestres " . $semestresNoRealizados->implode(', ') . ", Sí en el resto";
            }
        })->implode('; ');
    
        // Crear un prompt detallado y efectivo para Gemini
        $prompt = "Eres un profesional experimentado en la identificación de oportunidades de mejora en la intervención de procesos en la gestión de los de aula, por favor, ayúdame a identificar oportunidades de mejora en la intervención de procesos en la gestión de los de aula.
            Escribe un documento detallado de mejora para la gestión de los de aula en el siguiente semestre, considerando que estas son las actividades que se llevan a cabo durante el semestre:
            {$actividadesTexto}
            En el documento, identifica las oportunidades de mejora, sugiere acciones concretas para cada actividad y explica cómo estas acciones contribuirán al desarrollo académico del estudiante.";
    
        // Utilizar la API de Gemini para generar el contenido
        try {
            $response = Gemini::geminiPro()->generateContent($prompt);
            $generatedText = $response->text();
    
            // Guardar el resumen generado en la base de datos
            foreach ($activities as $activity) {
                foreach ($activity->actividadSemestres as $actividadSemestre) {
                    if (empty($actividadSemestre->archivo)) { // Verifica si el archivo está vacío antes de guardar
                        $actividadSemestre->archivo = $generatedText;
                        $actividadSemestre->save();
                    }
                }
            }
    
            return response()->json(['summary' => $generatedText]);
        } catch (\Exception $e) {
            Log::error('Error generating summary: ' . $e->getMessage());
            return response()->json(['error' => 'Error generating summary'], 500);
        }
    }

}
