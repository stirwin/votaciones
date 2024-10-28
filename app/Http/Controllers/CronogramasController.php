<?php

namespace App\Http\Controllers;

use App\Models\Cronograma;
use App\Http\Requests\StoreCronogramaRequest;
use App\Http\Requests\UpdateCronogramaRequest;
use App\Models\Actividad;
use App\Models\ActividadSemestre;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CronogramasController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Ciclo Planear - Se calcula el porcentaje de actividades completadas
        $actividadesPlanear = Actividad::where('ciclo', 'PLANEAR')->with(['progresoUsuario'])->get();
        $porcentajePlanear = $this->calcularProgreso($actividadesPlanear);

        // Ciclo Hacer - Se calcula en base a actividades y semestres completados
        $porcentajeHacer = $this->calcularProgresoSemestres('HACER');

        // Ciclo Verificar - Se calcula en base a actividades y semestres completados
        $porcentajeVerificar = $this->calcularProgresoSemestres('VERIFICAR');

        // Ciclo Actuar - Se calcula en base a actividades y semestres completados
        $porcentajeActuar = $this->calcularProgresoSemestres('ACTUAR');

        return Inertia::render('Cronogramas/index', [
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
            return $actividad->progresoUsuario && $actividad->progresoUsuario->realizado;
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
    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }



    public function store(Request $request)
    {
        // Validar los datos del formulario
        $request->validate([
            'actividad_id' => 'required|exists:actividades,id',
            'fecha_inicio' => 'required|date',
            'fecha_fin' => 'required|date',
        ]);

        // Crear el cronograma
        $cronograma = Cronograma::create([
            'fecha_inicio' => $request->fecha_inicio,
            'fecha_fin' => $request->fecha_fin,
            'user_id' => auth()->id(),
        ]);

        // Vincular la actividad con el cronograma en la tabla detalle_cronograma
        $cronograma->actividades()->attach($request->actividad_id);

        // Cargar la actividad asociada
        $actividad = Actividad::find($request->actividad_id);

        // Preparar la respuesta con todos los datos necesarios
        $response = [
            'id' => (string) $cronograma->id,
            'nombre' => $actividad->nombre,
            'description' => $actividad->descripcion,
            'cicloPHVA' => $actividad->ciclo,
            'fecha_inicio' => $cronograma->fecha_inicio,
            'fecha_fin' => $cronograma->fecha_fin,
        ];

        return response()->json($response);
    }




    /**
     * Display the specified resource.
     */
    public function showAll()
    {
        $userId = auth()->id();

        $cronogramas = Cronograma::with(['actividades' => function ($query) {
            $query->orderBy('created_at', 'desc');
        }])
            ->where('user_id', $userId)
            ->get();

        $formattedCronogramas = $cronogramas->map(function ($cronograma) {
            $lastActivity = $cronograma->actividades->first();

            return [
                'id' => (string) $cronograma->id,
                'nombre' => $lastActivity ? $lastActivity->nombre : null,
                'description' => $lastActivity ? $lastActivity->descripcion : null,
                'cicloPHVA' => $lastActivity ? $lastActivity->ciclo : null,
                'fecha_inicio' => $cronograma->fecha_inicio,
                'fecha_fin' => $cronograma->fecha_fin,
            ];
        });

        return response()->json($formattedCronogramas);
    }

    public function show($id)
    {
        $userId = auth()->id();

        $cronograma = Cronograma::with('actividades')
            ->where('id', $id)
            ->where('user_id', $userId)
            ->first();

        if (!$cronograma) {
            return response()->json(['message' => 'Cronograma no encontrado o no autorizado'], 404);
        }

        $actividad = $cronograma->actividades->first();

        $formattedCronograma = [
            'id' => (string) $cronograma->id,
            'nombre' => $actividad ? $actividad->nombre : null,
            'description' => $actividad ? $actividad->descripcion : null,
            'cicloPHVA' => $actividad ? $actividad->ciclo : null,
            'fecha_inicio' => $cronograma->fecha_inicio,
            'fecha_fin' => $cronograma->fecha_fin,
        ];

        return response()->json($formattedCronograma);
    }


    public function exportCronogramas()
    {
        try {
            $userId = auth()->id();

            $cronogramas = Cronograma::with(['actividades.actividadSemestres'])
                ->where('user_id', $userId)
                ->get();

            $exportData = $cronogramas->map(function ($cronograma) {
                $actividad = $cronograma->actividades->first();

                return [
                    'Fecha de Inicio' => $cronograma->fecha_inicio ? \Carbon\Carbon::parse($cronograma->fecha_inicio)->format('d/m/Y') : 'Sin fecha',
                    'Fecha de Fin' => $cronograma->fecha_fin ? \Carbon\Carbon::parse($cronograma->fecha_fin)->format('d/m/Y') : 'Sin fecha',
                    'Nombre de la Actividad' => $actividad ? $actividad->nombre : 'Sin nombre',
                    'Descripción de la Actividad' => $actividad ? $actividad->descripcion : 'Sin descripción',
                    'Ciclo de la Actividad' => $actividad ? $actividad->ciclo : 'Sin ciclo',
                    'Responsables' => $actividad ? $actividad->responsables : 'Sin responsables',
                    'Semestres Realizados' => $actividad && $actividad->actividadSemestres
                        ? $actividad->actividadSemestres->pluck('semestre')->implode(', ')
                        : 'Sin semestres',
                ];
            });

            return response()->json($exportData);
        } catch (\Exception $e) {
            \Log::error('Error al exportar cronogramas: ' . $e->getMessage());
            return response()->json(['message' => 'Error al exportar los cronogramas'], 500);
        }
    }

    public function destroy($id)
    {
        try {
            $userId = auth()->id();
    
            // Buscar el cronograma por ID y asegurarse de que pertenece al usuario autenticado
            $cronograma = Cronograma::where('id', $id)->where('user_id', $userId)->first();
    
            if (!$cronograma) {
                return response()->json(['message' => 'Cronograma no encontrado o no autorizado'], 404);
            }
    
            // Detach todas las actividades asociadas
            $cronograma->actividades()->detach();
    
            // Eliminar el cronograma
            $cronograma->delete();
    
            return response()->json(['message' => 'Cronograma eliminado correctamente'], 200);
        } catch (\Exception $e) {
            \Log::error('Error al eliminar cronograma: ' . $e->getMessage());
            return response()->json(['message' => 'Error al eliminar el cronograma'], 500);
        }
    }
    public function getRecentActivities()
    {
        $userId = auth()->id();
    
        // Obtener los cronogramas del usuario, ordenados por fecha de creación descendente
        $cronogramas = Cronograma::with(['actividades' => function ($query) {
                $query->select('actividades.id', 'actividades.nombre');
            }])
            ->where('user_id', $userId)
            ->orderBy('created_at', 'desc')
            ->limit(5) // Limitar a las 5 actividades más recientes
            ->get();
    
        // Formatear los datos para enviarlos al frontend
        $recentActivities = $cronogramas->map(function ($cronograma) {
            $actividad = $cronograma->actividades->first(); // Suponiendo que cada cronograma tiene una actividad
    
            return [
                'id' => $cronograma->id,
                'actividadNombre' => $actividad ? $actividad->nombre : 'Sin nombre',
                'fechaInicio' => $cronograma->fecha_inicio instanceof \Carbon\Carbon
                    ? $cronograma->fecha_inicio->format('Y-m-d')
                    : $cronograma->fecha_inicio, // Utilizar directamente si es string
            ];
        });
    
        return response()->json($recentActivities);
    }
}
