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

        // Calcular el progreso de cada ciclo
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
        $actividades = Actividad::where('ciclo', $ciclo)
            ->whereHas('progresoUsuario', function ($query) use ($userId) {
                $query->where('user_id', $userId);
            })
            ->with(['progresoUsuario' => function ($query) use ($userId) {
                $query->where('user_id', $userId);
            }])
            ->get();

        $total = $actividades->count();
        $completadas = $actividades->filter(function ($actividad) {
            return $actividad->progresoUsuario && $actividad->progresoUsuario->realizado;
        })->count();

        return $total > 0 ? ($completadas / $total) * 100 : 0;
    }

    private function calcularProgresoSemestres($ciclo, $userId)
    {
        $actividades = Actividad::where('ciclo', $ciclo)->get();
        $totalSemestres = $actividades->count() * 10; // Asumiendo 10 semestres por actividad
        $semestresCompletados = ActividadSemestre::whereIn('actividad_id', $actividades->pluck('id'))
            ->where('user_id', $userId)
            ->where('realizado', true)
            ->count();

        return $totalSemestres > 0 ? ($semestresCompletados / $totalSemestres) * 100 : 0;
    }
}
