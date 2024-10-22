<?php

namespace App\Http\Controllers;

use App\Models\Cronograma;
use App\Http\Requests\StoreCronogramaRequest;
use App\Http\Requests\UpdateCronogramaRequest;
use App\Models\Actividad;
use Inertia\Inertia;

class CronogramasController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('Cronogramas/index');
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
    public function store(StoreCronogramaRequest $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Cronograma $cronograma)
    {
        $cronograma = Cronograma::with('actividades')->find($cronograma->id);

        if (!$cronograma) {
            return response()->json(['message' => 'Cronograma not found'], 404);
        }

        // Asumimos que solo hay una actividad por cronograma para simplificar
        $actividad = $cronograma->actividades->first();

        if (!$actividad) {
            return response()->json(['message' => 'Actividad not found'], 404);
        }

        $formattedCronograma = [
            'id' => (string) $cronograma->id,
            'nombre' => $actividad->nombre,
            'description' => $actividad->descripcion,
            'cicloPHVA' => $actividad->ciclo,
            'fecha_inicio' => $cronograma->fecha_inicio,
            'fecha_fin' => $cronograma->fecha_fin,
        ];

        return response()->json($formattedCronograma);
    }

    /**
     * Show all the resources.
     */
    public function showAll()
    {
        $cronogramas = Cronograma::with(['actividades' => function ($query) {
            $query->orderBy('created_at', 'desc');
        }])->get();

        $formattedCronogramas = $cronogramas->map(function ($cronograma) {
            $lastActivity = $cronograma->actividades->first();

            return [
                'id' => (string) $cronograma->id,
                'title' => $lastActivity ? $lastActivity->nombre : null,
                'description' => $lastActivity ? $lastActivity->descripcion : null,
                'fecha_inicio' => $cronograma->fecha_inicio,
                'fecha_fin' => $cronograma->fecha_fin,
            ];
        });

        return response()->json($formattedCronogramas);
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
