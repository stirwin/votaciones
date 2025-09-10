<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Organ;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrganController extends Controller
{
    public function index(): Response
    {
        $organs = Organ::all();
        return Inertia::render('Admin/Organs/Index', compact('organs'));
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Organs/Create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        Organ::create($data);
        return redirect()->route('organs.index')->with('success', 'Órgano creado correctamente.');
    }

    public function edit(Organ $organ): Response
    {
        return Inertia::render('Admin/Organs/Edit', compact('organ'));
    }

    public function update(Request $request, Organ $organ)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        $organ->update($data);
        return redirect()->route('organs.index')->with('success', 'Órgano actualizado correctamente.');
    }

    public function destroy(Organ $organ)
    {
        $organ->delete();
        return redirect()->route('organs.index')->with('success', 'Órgano eliminado correctamente.');
    }
}
