<?php

namespace App\Http\Controllers;

use App\Models\Actividad;
use App\Models\ActividadSemestre;
use App\Models\Programa;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CicloPHVAController extends Controller
{
    public function hacer(Request $request)
    {
        // Si llega un parámetro por query, actualizamos la sesión.
        $programaActivo = $request->query('programa_id', session('programa_id', 1));
        $programaActivo = is_numeric($programaActivo) ? (int) $programaActivo : 1;
        session(['programa_id' => $programaActivo]);
        \Log::info("CicloHacer - Programa Activo en hacer(): " . $programaActivo);

        // Obtener todas las actividades del ciclo "HACER"
        $actividadesHacer = Actividad::where('ciclo', 'HACER')->get();

        // Obtener los programas del usuario autenticado (o todos)
        $user = auth()->user();
        $programasUsuario = $user->programas; 

        return Inertia::render('CicloPHVA/Hacer', [
            'actividadesHacer' => $actividadesHacer,
            'programaActivo'   => $programaActivo,
            'programas'        => $programasUsuario,
        ]);
    }

    public function getProgresoActividadesHacer()
    {
        try {
            $userId = auth()->id();
            $programaActivo = session('programa_id', '1');
            \Log::info("getProgresoActividadesHacer - Programa Activo: " . $programaActivo);

            // Obtener todas las actividades del ciclo "HACER"
            $actividadesHacer = Actividad::where('ciclo', 'HACER')->get();

            $actividadesConProgreso = $actividadesHacer->map(function ($actividad) use ($userId, $programaActivo) {
                $totalSemestres = 10; // 10 semestres por actividad

                // Filtrar los semestres completados para el programa activo
                $semestresCompletados = ActividadSemestre::where('actividad_id', $actividad->id)
                    ->where('user_id', $userId)
                    ->where('programa_id', $programaActivo)
                    ->where('realizado', true)
                    ->count();

                $completionRate = ($semestresCompletados / $totalSemestres) * 100;

                return [
                    'id'                   => $actividad->id,
                    'nombre'               => $actividad->nombre,
                    'descripcion'          => $actividad->descripcion,
                    'semestresCompletados' => $semestresCompletados,
                    'totalSemestres'       => $totalSemestres,
                    'completionRate'       => round($completionRate, 2),
                ];
            });

            return response()->json($actividadesConProgreso);
        } catch (\Exception $e) {
            \Log::error('Error al obtener el progreso de las actividades de "Hacer": ' . $e->getMessage());
            return response()->json(['message' => 'Error al obtener el progreso'], 500);
        }
    }

    public function actuar()
    {
        // Obtener la actividad del ciclo "ACTUAR"
        $actividadActuar = Actividad::where('ciclo', 'ACTUAR')->first();
        $user = auth()->user();
        $programasUsuario = $user->programas;
        
        // Armar el arreglo de resúmenes para cada programa del usuario.
        $resumenes = [];
        foreach ($programasUsuario as $programa) {
            $summaryRow = ActividadSemestre::where('actividad_id', $actividadActuar->id)
                ->where('user_id', $user->id)
                ->where('programa_id', $programa->id)
                ->where('semestre', 'General')
                ->first();
            $resumenes[] = [
                'programa_id' => $programa->id,
                'programa'    => $programa->nombre,
                'archivo'     => $summaryRow ? $summaryRow->archivo : null,
                'realizado'   => $summaryRow ? $summaryRow->realizado : false,
            ];
        }
        
        return Inertia::render('CicloPHVA/Actuar', [
            'actividadesActuar' => $actividadActuar,
            'resumenes'         => $resumenes,
        ]);
    }

    // Nuevo método para mostrar la actividad detallada
    public function mostrarActividadHacer($id)
    {
        $programaActivo = session('programa_id', '');
        \Log::info("mostrarActividadHacer - Programa Activo: " . $programaActivo);

        // Obtener la actividad por ID y ciclo "HACER", filtrando también por el programa activo en los cronogramas
        $actividad = Actividad::with(['cronogramas' => function ($query) use ($programaActivo) {
            $query->where('user_id', auth()->id())
                  ->where('programa_id', $programaActivo);
        }])
            ->where('id', $id)
            ->where('ciclo', 'HACER')
            ->firstOrFail();

        // Obtener los semestres asociados a esta actividad para el usuario actual y el programa activo
        $actividadSemestres = ActividadSemestre::where('actividad_id', $id)
            ->where('user_id', auth()->id())
            ->where('programa_id', $programaActivo)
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
                'archivo'   => $semestreData ? $semestreData->archivo : null,
            ];
        }

        // Obtener el cronograma del usuario actual relacionado con la actividad y el programa activo
        $cronograma = $actividad->cronogramas->first();

        return Inertia::render('CicloPHVA/HacerID', [
            'actividad'           => $actividad,
            'actividadSemestres'  => $actividadSemestresData,
            'cronograma'          => $cronograma,
            'programaActivo'      => $programaActivo,
        ]);
    }

    public function getHacerStats()
    {
        try {
            $userId = Auth::id();
            $programaActivo = session('programa_id', '');
            \Log::info("getHacerStats - Programa Activo: " . $programaActivo);

            // Obtener todas las actividades del ciclo "HACER"
            $actividadesHacer = Actividad::where('ciclo', 'HACER')->get();
            $totalActivities = $actividadesHacer->count();
            $actividadIds = $actividadesHacer->pluck('id');

            // Filtrar los semestres completados para el programa activo
            $completedSemesters = ActividadSemestre::whereIn('actividad_id', $actividadIds)
                ->where('user_id', $userId)
                ->where('programa_id', $programaActivo)
                ->where('realizado', true)
                ->count();

            $totalSemesters = $totalActivities * 10; // 10 semestres por actividad
            $completionRate = $totalSemesters > 0 ? ($completedSemesters / $totalSemesters) * 100 : 0;

            return response()->json([
                'totalSemesters'     => $totalSemesters,
                'completedSemesters' => $completedSemesters,
                'completionRate'     => round($completionRate, 2),
            ]);
        } catch (\Exception $e) {
            \Log::error('Error al obtener el progreso de HACER: ' . $e->getMessage());
            return response()->json(['message' => 'Error al obtener el progreso de HACER'], 500);
        }
    }

    public function getActuarStats()
    {
        try {
            $userId = Auth::id();

            // Obtener la actividad del ciclo "ACTUAR"
            $actividadActuar = Actividad::where('ciclo', 'ACTUAR')->first();

            // Revisar si la actividad existe
            if (!$actividadActuar) {
                return response()->json([
                    'totalActivities' => 0,
                    'completedGeneral' => false,
                    'completionRate' => 0,
                ]);
            }

            // Total de actividades (en este caso, siempre es 1)
            $totalActivities = 1;

            // Buscar el estado de la actividad "General" en el ciclo "ACTUAR" para el usuario
            $actividadGeneral = ActividadSemestre::where('actividad_id', $actividadActuar->id)
                ->where('user_id', $userId)
                ->where('semestre', 'General')
                ->first();

            // Verificar si la actividad general está completada
            $completedGeneral = $actividadGeneral && $actividadGeneral->realizado;

            // Calcular el porcentaje de completitud
            $completionRate = $completedGeneral ? 100 : 0;

            return response()->json([
                'totalActivities' => $totalActivities,
                'completedGeneral' => $completedGeneral,
                'completionRate' => $completionRate,
            ]);
        } catch (\Exception $e) {
            \Log::error('Error al obtener estadísticas de "Actuar": ' . $e->getMessage());
            return response()->json(['message' => 'Error al obtener estadísticas de "Actuar"'], 500);
        }
    }

    //GRAFICAS DEL ACTUAR

    //primera grafica
    public function getCycleProgress()
    {
        try {
            $userId = Auth::id();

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
            $userId = Auth::id();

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
            $userId = Auth::id();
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
