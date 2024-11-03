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

        // 1. Obtener las actividades del usuario con sus semestres y estado de realización
        $activities = Actividad::with(['actividadSemestres' => function ($query) use ($userId) {
            $query->where('user_id', $userId)
                  ->select('actividad_id', 'semestre', 'realizado');
        }])->get(['id', 'nombre', 'ciclo']);

        // 2. Procesar las actividades para construir el texto descriptivo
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

        // 3. Crear un prompt detallado y efectivo para Gemini
        $prompt = "Eres un profesional experimentado en la identificación de oportunidades de mejora en la intervención de procesos en la gestión de los de aula, por favor, ayúdame a identificar oportunidades de mejora en la intervención de procesos en la gestión de los de aula.
            Escribe un documento detallado de mejora para la gestión de los de aula en el siguiente semestre, considerando que estas son las actividades que se llevan a cabo durante el semestre:
            {$actividadesTexto}
            En el documento, identifica las oportunidades de mejora, sugiere acciones concretas para cada actividad y explica cómo estas acciones contribuirán al desarrollo académico del estudiante.";

        // 4. Utilizar la API de Gemini para generar el contenido
        try {
            $response = Gemini::geminiPro()->generateContent($prompt);
            $generatedText = $response->text();

            // 5. Retornar el texto generado al frontend
            return response()->json(['text' => $generatedText]);

        } catch (\Exception $e) {
            Log::error('Error al generar el informe: ' . $e->getMessage());
            return response()->json(['error' => 'Error al generar el informe.'], 500);
        }
    }

}
