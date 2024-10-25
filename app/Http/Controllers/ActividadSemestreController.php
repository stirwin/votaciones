<?php

namespace App\Http\Controllers;

use App\Models\Actividad;
use Illuminate\Http\Request;
use App\Models\ActividadSemestre;

class ActividadSemestreController extends Controller
{

    public function apiUpdate(Request $request)
    {
        $request->validate([
            'actividad_id' => 'required|exists:actividades,id',
            'realizado' => 'required|boolean',
            'semestre' => 'nullable|string|max:20',
        ]);

        $userId = auth()->id();
        $actividadId = $request->actividad_id;

        // Obtener la actividad para verificar el ciclo
        $actividad = Actividad::find($actividadId);
        $semestre = $request->semestre;




        if ($actividad->ciclo == 'PLANEAR') {
            // Para el ciclo PLANEAR, actualizar todos los semestres
            $semestres = [
                'Semestre I',
                'Semestre II',
                'Semestre III',
                'Semestre IV',
                'Semestre V',
                'Semestre VI',
                'Semestre VII',
                'Semestre VIII',
                'Semestre IX',
                'Semestre X',
            ];

            foreach ($semestres as $semestre) {
                // Buscar o crear el registro para cada semestre
                $actividadSemestre = ActividadSemestre::firstOrCreate(
                    [
                        'actividad_id' => $actividadId,
                        'user_id' => $userId,
                        'semestre' => $semestre,
                    ],
                    [
                        'realizado' => $request->realizado,
                    ]
                );

                // Si ya existe, actualizar el estado de 'realizado'
                if (!$actividadSemestre->wasRecentlyCreated) {
                    $actividadSemestre->realizado = $request->realizado;
                    $actividadSemestre->save();
                }
            }
        } elseif ($actividad->ciclo == 'VERIFICAR') {
            // Para el ciclo VERIFICAR, actualizar todos los semestres
            $semestres = [
                'Semestre I',
                'Semestre II',
                'Semestre III',
                'Semestre IV',
                'Semestre V',
                'Semestre VI',
                'Semestre VII',
                'Semestre VIII',
                'Semestre IX',
                'Semestre X',
            ];

            foreach ($semestres as $semestre) {
                // Buscar o crear el registro para cada semestre
                $actividadSemestre = ActividadSemestre::firstOrCreate(
                    [
                        'actividad_id' => $actividadId,
                        'user_id' => $userId,
                        'semestre' => $semestre,
                    ],
                    [
                        'realizado' => $request->realizado,
                    ]
                );

                // Si ya existe, actualizar el estado de 'realizado'
                if (!$actividadSemestre->wasRecentlyCreated) {
                    $actividadSemestre->realizado = $request->realizado;
                    $actividadSemestre->save();
                }
            }
        } elseif ($actividad->ciclo == 'HACER') {
            // Actualizar el semestre específico para el usuario
            ActividadSemestre::updateOrCreate(
                [
                    'actividad_id' => $actividadId,
                    'user_id' => $userId,
                    'semestre' => $semestre,
                ],
                [
                    'realizado' => $request->realizado,
                ]
            );
        }


        return response()->json(['success' => true, 'message' => 'Actividad actualizada correctamente.']);
    }
}
