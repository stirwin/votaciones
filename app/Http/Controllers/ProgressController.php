<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Actividad;
use App\Models\ActividadSemestre;
use Illuminate\Http\Request;

class ProgressController extends Controller
{

    //controla el progreso se cada ciclo mostrandolo en las card
    public function getProgress(Request $request)
    {
        $userId = auth()->id();

        // Calcular el progreso de cada ciclo filtrado por el programa activo
        $progreso = [
            'PLANEAR' => $this->calcularProgresoCiclo('PLANEAR', $userId),
            'HACER' => $this->calcularProgresoSemestres('HACER', $userId),
            'VERIFICAR' => $this->calcularProgresoCiclo('VERIFICAR', $userId),
            'ACTUAR' => $this->calcularProgresoCiclo('ACTUAR', $userId),
        ];

        return response()->json(['progreso' => $progreso]);
    }

    private function calcularProgresoCiclo($ciclo, $userId)
    {
        // Obtenemos el programa activo desde la sesión (con un valor por defecto "1")
        $programaActivo = session('programa_id', '1');

        // Se obtienen todas las actividades del ciclo, SIN filtrar con whereHas,
        // y se carga (con relación) el progreso del usuario para el programa activo.
        $actividades = Actividad::where('ciclo', $ciclo)
            ->with(['progresoUsuario' => function ($query) use ($userId, $programaActivo) {
                $query->where('user_id', $userId)
                      ->where('programa_id', $programaActivo);
            }])
            ->get();

        $total = $actividades->count();

        // Filtramos aquellas actividades que tengan la relación y que estén marcadas como completadas.
        $completadas = $actividades->filter(function ($actividad) {
            return $actividad->progresoUsuario && $actividad->progresoUsuario->realizado;
        })->count();

        return $total > 0 ? ($completadas / $total) * 100 : 0;
    }

    private function calcularProgresoSemestres($ciclo, $userId)
    {
        // Se obtiene el programa activo desde la sesión
        $programaActivo = session('programa_id', '1');

        $actividades = Actividad::where('ciclo', $ciclo)->get();
        $totalSemestres = $actividades->count() * 10; // Asumiendo 10 semestres por actividad

        $semestresCompletados = ActividadSemestre::whereIn('actividad_id', $actividades->pluck('id'))
            ->where('user_id', $userId)
            ->where('programa_id', $programaActivo)
            ->where('realizado', true)
            ->count();

        return $totalSemestres > 0 ? ($semestresCompletados / $totalSemestres) * 100 : 0;
    }
}
