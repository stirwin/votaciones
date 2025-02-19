<?php

namespace App\Http\Controllers;

use App\Models\Actividad;
use App\Models\ActividadSemestre;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class ActividadSemestreController extends Controller
{
    //Actualizar actividades
    public function apiUpdate(Request $request)
    {
        
        
        // Validación de los datos recibidos
        $request->validate([
            'actividad_id' => 'required|exists:actividades,id',
            'realizado' => 'required|boolean',
            'semestre' => 'nullable|string|max:20',
            'programa_id' => 'nullable|exists:programas,id',
        ]);

        // Obtener el usuario actual y los datos de la solicitud
        $userId = Auth::id();
        $actividadId = $request->input('actividad_id');
        $realizado = $request->input('realizado');
        $semestre = $request->input('semestre');
        $programaId = $request->input('programa_id');
        // Buscar la actividad para determinar a qué ciclo pertenece
        $actividad = Actividad::findOrFail($actividadId);


        // Asociar la actividad al usuario en la tabla pivote, 
        // adjuntando además el id del programa en la columna extra del pivot

        // Verificar si ya existe la relación con el usuario
        if ($actividad->responsables()->where('user_id', $userId)->exists()) {
            $actividad->responsables()->updateExistingPivot($userId, ['programa_id' => $programaId]);
        } else {
            $actividad->responsables()->attach($userId, ['programa_id' => $programaId]);
        }

        // Si el ciclo es PLANEAR o VERIFICAR, creamos o actualizamos un único registro en actividad_semestre
        if (in_array($actividad->ciclo, ['PLANEAR', 'VERIFICAR', 'ACTUAR'])) {
            // Asignar 'General' como valor para el semestre
            $semestreGeneral = 'General';

            $actividadSemestre = ActividadSemestre::firstOrCreate(
                [
                    'actividad_id' => $actividadId,
                    'user_id' => $userId,
                    'semestre' => $semestreGeneral, // Especificamos el semestre
                    'programa_id' => $programaId, // Asociamos el programa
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
                    'programa_id' => $programaId,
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

    //Activar actividad del actuar actuar y marcarla como true
    public function isActuarActivated(Request $request)
    {
        $userId = Auth::id();
        $programaId = $request->query('programa_id', session('programa_id', '1'));

        // Obtener la actividad "ACTUAR"
        $actuarActividad = Actividad::where('ciclo', 'ACTUAR')->first();

        if (!$actuarActividad) {
            return response()->json(['activated' => false, 'actividad_id' => null]);
        }

        // Buscar la relación en la tabla actividad_semestre para el semestre "General" y el programa activo
        $actividadSemestre = ActividadSemestre::where('actividad_id', $actuarActividad->id)
            ->where('user_id', $userId)
            ->where('semestre', 'General')
            ->where('programa_id', $programaId)
            ->first();

        $activated = $actividadSemestre && $actividadSemestre->realizado;

        return response()->json(['activated' => $activated, 'actividad_id' => $actuarActividad->id]);
    }


    //subir archivo
    // Subir archivo por semestre
    public function uploadFile(Request $request)
    {
        $request->validate([
            'actividad_id' => 'required|exists:actividades,id',
            'archivo' => 'required|mimes:pdf|max:2048', // Máximo 2MB
            'semestre' => 'required|string|max:20',
        ]);

        $userId = Auth::id();
        $actividadId = $request->input('actividad_id');
        $semestre = $request->input('semestre');

        // Buscar la actividad para determinar a qué ciclo pertenece
        $actividad = Actividad::findOrFail($actividadId);

        // Asociar la actividad al usuario en la tabla actividad_responsable si no está asociada
        $actividad->responsables()->syncWithoutDetaching([$userId]);

        // Buscar o crear el registro en actividad_semestre
        $actividadSemestre = ActividadSemestre::firstOrCreate(
            [
                'actividad_id' => $actividadId,
                'user_id' => $userId,
                'semestre' => $semestre,
            ]
        );

        // Procesar y guardar el archivo
        if ($request->hasFile('archivo')) {
            // Eliminar el archivo anterior si existe
            if ($actividadSemestre->archivo) {
                Storage::disk('public')->delete($actividadSemestre->archivo);
            }

            $file = $request->file('archivo');
            $filename = time() . '_' . $file->getClientOriginalName();
            $filepath = $file->storeAs('archivos', $filename, 'public');

            // Guardar la ruta del archivo en el modelo
            $actividadSemestre->archivo = $filepath;
            $actividadSemestre->save();
        }

        return response()->json([
            'success' => true,
            'message' => 'Archivo subido correctamente.',
            'filePath' => $actividadSemestre->archivo, // Enviamos la ruta del archivo al frontend
        ]);
    }

    // Eliminar archivo por semestre
    public function deleteFile($actividadId, $semestre)
    {
        $userId = Auth::id();

        // Decodificar el semestre si contiene caracteres especiales
        $semestre = urldecode($semestre);

        // Buscar la actividad del semestre
        $actividadSemestre = ActividadSemestre::where('actividad_id', $actividadId)
            ->where('user_id', $userId)
            ->where('semestre', $semestre)
            ->first();

        if (!$actividadSemestre || !$actividadSemestre->archivo) {
            return response()->json(['success' => false, 'message' => 'Archivo no encontrado o no autorizado.'], 404);
        }

        // Eliminar el archivo del almacenamiento
        Storage::disk('public')->delete($actividadSemestre->archivo);

        // Actualizar el registro en la base de datos
        $actividadSemestre->archivo = null;
        $actividadSemestre->save();

        return response()->json(['success' => true, 'message' => 'Archivo eliminado correctamente.']);
    }
}
