<?php

namespace App\Http\Controllers;

use App\Models\Actividad;
use App\Models\ActividadSemestre;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $userId = auth()->id();
    
        // Obtener actividades del ciclo 'PLANEAR' y verificar el progreso del usuario actual
        $actividadesPlanear = Actividad::where('ciclo', 'PLANEAR')
            ->with(['progresoUsuario' => function ($query) use ($userId) {
                $query->where('user_id', $userId);
            }, 'cronogramas' => function ($query) use ($userId) {
                $query->where('user_id', $userId);  // Filtrar cronogramas por usuario
            }])
            ->get()
            ->map(function ($actividad) {
                // Obtener cronograma específico del usuario actual
                $cronogramaUsuario = $actividad->cronogramas->first();
    
                return [
                    'id' => $actividad->id,
                    'nombre' => $actividad->nombre,
                    'descripcion' => $actividad->descripcion,
                    'responsables' => $actividad->responsables,
                    'ciclo' => $actividad->ciclo,
                    'created_at' => $actividad->created_at,
                    'fecha_inicio' => $cronogramaUsuario?->fecha_inicio ?? null,
                    'fecha_fin' => $cronogramaUsuario?->fecha_fin ?? null,
                    'progresoUsuario' => $actividad->progresoUsuario ? [
                        'realizado' => $actividad->progresoUsuario->realizado,
                    ] : null,
                ];
            });
    
        // Repetir para otros ciclos si es necesario
        $actividadesVerificar = Actividad::where('ciclo', 'VERIFICAR')
            ->with(['progresoUsuario' => function ($query) use ($userId) {
                $query->where('user_id', $userId);
            }, 'cronogramas' => function ($query) use ($userId) {
                $query->where('user_id', $userId);
            }])
            ->get()
            ->map(function ($actividad) {
                $cronogramaUsuario = $actividad->cronogramas->first();
    
                return [
                    'id' => $actividad->id,
                    'nombre' => $actividad->nombre,
                    'descripcion' => $actividad->descripcion,
                    'responsables' => $actividad->responsables,
                    'ciclo' => $actividad->ciclo,
                    'created_at' => $actividad->created_at,
                    'fecha_inicio' => $cronogramaUsuario?->fecha_inicio ?? null,
                    'fecha_fin' => $cronogramaUsuario?->fecha_fin ?? null,
                    'progresoUsuario' => $actividad->progresoUsuario ? [
                        'realizado' => $actividad->progresoUsuario->realizado,
                    ] : null,
                ];
            });
    
        // Calcular porcentajes
        $porcentajePlanear = $this->calcularProgreso($actividadesPlanear);
        $porcentajeVerificar = $this->calcularProgreso($actividadesVerificar);
    
        // Calcular progreso del ciclo HACER y ACTUAR en base a semestres
        $porcentajeHacer = $this->calcularProgresoSemestres('HACER');
        $porcentajeActuar = $this->calcularProgresoSemestres('ACTUAR');
    
        // Renderizar la vista con los datos
        return Inertia::render('Dashboard', [
            'actividadesPlanear' => $actividadesPlanear,
            'actividadesVerificar' => $actividadesVerificar,
            'progreso' => [
                'PLANEAR' => $porcentajePlanear,
                'HACER' => $porcentajeHacer,
                'VERIFICAR' => $porcentajeVerificar,
                'ACTUAR' => $porcentajeActuar,
            ]
        ]);
    }
    

    private function calcularProgreso($actividades)
    {
        $total = $actividades->count();
        $completadas = $actividades->filter(function ($actividad) {
            return $actividad['progresoUsuario'] && $actividad['progresoUsuario']['realizado'];
        })->count();

        return $total > 0 ? ($completadas / $total) * 100 : 0;
    }

    private function calcularProgresoSemestres($ciclo)
    {
        $actividades = Actividad::where('ciclo', $ciclo)->get();
        $totalSemestres = $actividades->count() * 10; // Asumiendo 10 semestres por actividad
        $semestresCompletados = ActividadSemestre::whereIn('actividad_id', $actividades->pluck('id'))
            ->where('realizado', true)
            ->count();

        return $totalSemestres > 0 ? ($semestresCompletados / $totalSemestres) * 100 : 0;
    }
}
