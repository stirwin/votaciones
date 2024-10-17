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
        // $cronogramas = Cronograma::where('id', $cronograma)
        //     ->with('actividades')
        //     ->get()
        //     ->map(function ($cronograma) {
        //         return [
        //             'id' => (string) $cronograma->id,
        //             'nombre' => $cronograma->actividad->title,
        //             'description' => $cronograma->actividad->description,
        //             'cicloPHVA' => $cronograma->actividad->cicloPHVA,
        //             'fecha_inicio' => $cronograma->fecha_inicio->toDateString(),
        //             'fecha_fin' => $cronograma->fecha_fin->toDateString(),
        //         ];
        //     });

        // return response()->json($cronogramas);
    }

    /**
     * Show all the resources.
     */
    public function showAll() {
        // $cronogramas = Cronograma::with('actividades')
        //     ->get()
        //     ->map(function ($cronograma) {
        //         return [
        //             'id' => (string) $cronograma->id,
        //             'nombre' => $cronograma->actividades,
        //             'description' => $cronograma->actividad->description,
        //             'cicloPHVA' => $cronograma->actividad->cicloPHVA,
        //             'fecha_inicio' => $cronograma->fecha_inicio->toDateString(),
        //             'fecha_fin' => $cronograma->fecha_fin->toDateString(),
        //         ];
        //     });

        // return response()->json($cronogramas);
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
