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

    /**
     * Store a newly created resource in storage.
     */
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

        return response()->json($cronograma);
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
    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Cronograma $cronograma)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateCronogramaRequest $request, Cronograma $cronograma)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Cronograma $cronograma)
    {
        //
    }
}
