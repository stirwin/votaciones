<?php

namespace App\Http\Controllers;

use App\Models\Actividad;
use App\Models\ActividadSemestre;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CicloPHVAController extends Controller
{
    public function hacer()
    {
        // Obtener todas las actividades del ciclo "HACER"
        $actividadesHacer = Actividad::where('ciclo', 'HACER')->get();

        // Renderizar la vista de Inertia con las actividades de "Hacer"
        return Inertia::render('CicloPHVA/Hacer', [
            'actividadesHacer' => $actividadesHacer,
        ]);
    }

    public function actuar()
    {
        // Obtener todas las actividades del ciclo "ACTUAR"
        $actividadesActuar = Actividad::where('ciclo', 'ACTUAR')->get();

        // Renderizar la vista de Inertia con las actividades de "Actuar"
        return Inertia::render('CicloPHVA/Actuar', [
            'actividadesActuar' => $actividadesActuar,
        ]);
    }

    // Nuevo método para mostrar la actividad detallada
    public function mostrarActividadHacer($id)
    {
        // Obtener la actividad por ID y ciclo "HACER"
        $actividad = Actividad::where('id', $id)
            ->where('ciclo', 'HACER')
            ->firstOrFail();

        // Obtener los semestres asociados a esta actividad para el usuario actual
        $actividadSemestres = ActividadSemestre::where('actividad_id', $id)
            ->where('user_id', auth()->id())
            ->get();

        // Crear una lista de semestres con su estado de realización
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

        $actividadSemestresData = [];

        foreach ($semestres as $semestre) {
            $semestreData = $actividadSemestres->firstWhere('semestre', $semestre);

            $actividadSemestresData[] = [
                'semestre' => $semestre,
                'realizado' => $semestreData ? $semestreData->realizado : false,
            ];
        }

        // Renderizar la vista con los datos de la actividad y los semestres
        return Inertia::render('CicloPHVA/HacerID', [
            'actividad' => $actividad,
            'actividadSemestres' => $actividadSemestresData,
        ]);
    }

        public function getHacerStats()
    {
        try {
            $userId = auth()->id();

            // Obtener todas las actividades del ciclo "HACER" para el usuario actual
            $actividadesHacer = Actividad::where('ciclo', 'HACER')->get();

            // Total de actividades en el ciclo "HACER"
            $totalActivities = $actividadesHacer->count();

            // Obtener los IDs de las actividades del ciclo "HACER"
            $actividadIds = $actividadesHacer->pluck('id');

            // Contar los semestres completados por el usuario en el ciclo "HACER"
            $completedSemesters = ActividadSemestre::whereIn('actividad_id', $actividadIds)
                ->where('user_id', $userId)
                ->where('realizado', true)
                ->count();

            // Total de semestres (10 semestres por cada actividad en el ciclo "HACER")
            $totalSemesters = $totalActivities * 10;

            // Porcentaje de completitud
            $completionRate = $totalSemesters > 0 ? ($completedSemesters / $totalSemesters) * 100 : 0;

            return response()->json([
                'totalActivities' => $totalActivities,
                'completedSemesters' => $completedSemesters,
                'totalSemesters' => $totalSemesters,
                'completionRate' => round($completionRate, 2),
            ]);
        } catch (\Exception $e) {
            \Log::error('Error al obtener estadísticas de "Hacer": ' . $e->getMessage());
            return response()->json(['message' => 'Error al obtener estadísticas'], 500);
        }
    }

    //primera grafica
    public function getCycleProgress()
    {
        try {
            $userId = auth()->id();

            // Definir los ciclos a calcular
            $ciclos = ['PLANEAR', 'HACER', 'VERIFICAR', 'ACTUAR'];

            // Crear un array para almacenar el progreso de cada ciclo
            $progressData = [];

            foreach ($ciclos as $ciclo) {
                if ($ciclo === 'PLANEAR' || $ciclo === 'VERIFICAR') {
                    $actividades = Actividad::where('ciclo', $ciclo)
                        ->with(['progresoUsuario' => function ($query) use ($userId) {
                            $query->where('user_id', $userId);
                        }, 'cronogramas' => function ($query) use ($userId) {
                            $query->where('user_id', $userId);
                        }])
                        ->get();

                    $total = $actividades->count();
                    $completadas = $actividades->filter(function ($actividad) {
                        return $actividad->progresoUsuario && $actividad->progresoUsuario->realizado;
                    })->count();

                    $completionRate = $total > 0 ? ($completadas / $total) * 100 : 0;
                } else {
                    $actividades = Actividad::where('ciclo', $ciclo)->get();
                    $totalSemestres = $actividades->count() * 10; // Asumiendo 10 semestres por actividad
                    $semestresCompletados = ActividadSemestre::whereIn('actividad_id', $actividades->pluck('id'))
                        ->where('user_id', $userId)
                        ->where('realizado', true)
                        ->count();

                    $completionRate = $totalSemestres > 0 ? ($semestresCompletados / $totalSemestres) * 100 : 0;
                }

                $progressData[$ciclo] = [
                    'completionRate' => round($completionRate, 2),
                ];
            }

            return response()->json($progressData);
        } catch (\Exception $e) {
            \Log::error('Error al obtener el progreso de los ciclos: ' . $e->getMessage());
            return response()->json(['message' => 'Error al obtener el progreso de los ciclos'], 500);
        }
    }

    //segunda grafica
    public function getHacerProgress()
    {
        try {
            $userId = auth()->id();

            // Obtener todas las actividades del ciclo "HACER"
            $actividadesHacer = Actividad::where('ciclo', 'HACER')->get();

            \Log::info('Actividades Hacer:', [
                'count' => $actividadesHacer->count(),
                'actividades' => $actividadesHacer->pluck('id')->toArray()
            ]);

            // Total de actividades en el ciclo "HACER"
            $totalActivities = $actividadesHacer->count();

            // Total de semestres (10 semestres por cada actividad)
            $totalSemesters = $totalActivities * 10;

            // Contar los semestres completados por el usuario en el ciclo "HACER"
            $completedSemesters = ActividadSemestre::whereIn('actividad_id', $actividadesHacer->pluck('id'))
                ->where('user_id', $userId)
                ->where('realizado', true)
                ->count();

            // Calcular los semestres restantes
            $remainingSemesters = $totalSemesters - $completedSemesters;

            \Log::info('Semestres Completados:', [
                'completedSemesters' => $completedSemesters,
                'remainingSemesters' => $remainingSemesters
            ]);

            // Porcentaje de completitud
            $completionRate = $totalSemesters > 0 ? ($completedSemesters / $totalSemesters) * 100 : 0;

            return response()->json([
                'totalSemesters' => $totalSemesters,
                'completedSemesters' => $completedSemesters,
                'remainingSemesters' => $remainingSemesters,
                'completionRate' => round($completionRate, 2),
            ]);
        } catch (\Exception $e) {
            \Log::error('Error al obtener el progreso de HACER: ' . $e->getMessage());
            return response()->json(['message' => 'Error al obtener el progreso de HACER'], 500);
        }
    }
    //tercera grafica
    public function getActividadesRealizadasPorCiclo()
    {
        try {
            $userId = auth()->id();
            $ciclos = ['PLANEAR', 'HACER', 'VERIFICAR', 'ACTUAR'];

            // Recorremos cada ciclo para contar las actividades realizadas
            $actividadesPorCiclo = collect($ciclos)->map(function ($ciclo) use ($userId) {
                // Contar solo las actividades realizadas para el usuario en cada ciclo
                $count = Actividad::where('ciclo', $ciclo)
                    ->whereHas('progresoUsuario', function ($query) use ($userId) {
                        $query->where('user_id', $userId)->where('realizado', true);
                    })
                    ->count();

                return [
                    'ciclo' => $ciclo,
                    'count' => $count,
                ];
            });

            return response()->json($actividadesPorCiclo);
        } catch (\Exception $e) {
            \Log::error('Error al obtener actividades realizadas por ciclo: ' . $e->getMessage());
            return response()->json(['message' => 'Error al obtener actividades realizadas por ciclo'], 500);
        }
    }

}
