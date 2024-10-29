<?php

namespace App\Http\Controllers;

use App\Models\Actividad;
use App\Models\ActividadSemestre;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ActividadSemestreController extends Controller
{
    public function apiUpdate(Request $request)
    {
        // Validación de los datos recibidos
        $request->validate([
            'actividad_id' => 'required|exists:actividades,id',
            'realizado' => 'required|boolean',
            'semestre' => 'nullable|string|max:20',
        ]);

        // Obtener el usuario actual y los datos de la solicitud
        $userId = Auth::id();
        $actividadId = $request->input('actividad_id');
        $realizado = $request->input('realizado');
        $semestre = $request->input('semestre');

        // Buscar la actividad para determinar a qué ciclo pertenece
        $actividad = Actividad::findOrFail($actividadId);

        // Asociar la actividad al usuario en la tabla actividad_responsable si no está asociada
        $actividad->responsables()->syncWithoutDetaching([$userId]);

        // Si el ciclo es PLANEAR o VERIFICAR, creamos o actualizamos un único registro en actividad_semestre
        if (in_array($actividad->ciclo, ['PLANEAR', 'VERIFICAR', 'ACTUAR'])) {
            // Asignar 'General' como valor para el semestre
            $semestreGeneral = 'General';

            $actividadSemestre = ActividadSemestre::firstOrCreate(
                [
                    'actividad_id' => $actividadId,
                    'user_id' => $userId,
                    'semestre' => $semestreGeneral, // Especificamos el semestre
                ],
                [
                    'realizado' => $realizado,
                ]
            );

            if (!$actividadSemestre->wasRecentlyCreated) {
                $actividadSemestre->realizado = $realizado;
                $actividadSemestre->save();
            }
        }
        // Si el ciclo es HACER, creamos o actualizamos el registro específico para el semestre
        elseif ($actividad->ciclo === 'HACER') {
            if (!$semestre) {
                return response()->json([
                    'success' => false,
                    'message' => 'Para el ciclo HACER se requiere especificar un semestre.'
                ], 422);
            }

            ActividadSemestre::updateOrCreate(
                [
                    'actividad_id' => $actividadId,
                    'user_id' => $userId,
                    'semestre' => $semestre,
                ],
                [
                    'realizado' => $realizado,
                ]
            );
        }

        // Opcional: manejar el ciclo ACTUAR si es necesario
        elseif ($actividad->ciclo === 'ACTUAR') {
            // Lógica específica para ACTUAR si se requiere
        }

        return response()->json([
            'success' => true,
            'message' => 'Actividad actualizada correctamente.'
        ]);
    }


    public function isActuarActivated()
{
    $userId = Auth::id();

    // Obtener la actividad "Actuar"
    $actuarActividad = Actividad::where('ciclo', 'ACTUAR')->first();

    if (!$actuarActividad) {
        return response()->json(['activated' => false, 'actividad_id' => null]);
    }

    // Verificar si el usuario ha realizado la actividad "Actuar"
    $actividadSemestre = ActividadSemestre::where('actividad_id', $actuarActividad->id)
        ->where('user_id', $userId)
        ->where('semestre', 'General')
        ->first();

    $activated = $actividadSemestre && $actividadSemestre->realizado;

    return response()->json(['activated' => $activated, 'actividad_id' => $actuarActividad->id]);
}
}
