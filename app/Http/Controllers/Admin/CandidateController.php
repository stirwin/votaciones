<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Candidate;
use App\Models\Organ;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class CandidateController extends Controller
{
    public function index(): Response
    {
        $candidates = Candidate::with(['organ', 'role'])->get();
        $organs = Organ::all();
        $roles = \Spatie\Permission\Models\Role::all();
        return Inertia::render('Admin/Candidates/Index', compact('candidates', 'organs', 'roles'));
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Candidates/Create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name'  => 'required|string|max:255',
            // 'photo' ahora es un archivo opcional (imagen) con tamaño máximo 2MB
            'photo'      => 'nullable|image|max:2048',
            'organ_id'   => 'required|exists:organs,id',
            'role_id'    => 'required|exists:roles,id',
            // Nuevos campos: programa y lema
            'program'    => 'nullable|string|max:255',
            'lema'       => 'nullable|string|max:255',
        ]);

        // Si se sube un archivo de imagen, guárdalo y actualiza $data['photo']
        if ($request->hasFile('photo')) {
            // Se guarda en el disco 'public' en una carpeta llamada 'candidates'
            $data['photo'] = $request->file('photo')->store('candidates', 'public');
        } else {
            // Opcional: si no se sube imagen, puedes dejar la foto como null o asignar un valor predeterminado
            $data['photo'] = null;
        }

        Candidate::create($data);
        return redirect()->route('candidates.index')->with('success', 'Candidato creado correctamente.');
    }

    public function edit(Candidate $candidate): Response
    {
        return Inertia::render('Admin/Candidates/Edit', compact('candidate'));
    }

    public function update(Request $request, Candidate $candidate)
    {
        $data = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'organ_id' => 'required|exists:organs,id',
            'role_id' => 'required|exists:roles,id',
            'photo' => 'nullable|image|max:2048',
            'program' => 'nullable|string',
            'lema' => 'nullable|string',
        ]);
    
        if ($request->hasFile('photo')) {
            // Eliminar foto anterior solo si existe
            if ($candidate->photo && Storage::exists($candidate->photo)) {
                Storage::delete($candidate->photo);
            }
            // Guardar nueva foto
            $data['photo'] = $request->file('photo')->store('candidates', 'public');
        } else {
            // Mantener foto existente si no se sube nueva
            $data['photo'] = $candidate->photo;
        }
    
        $candidate->update($data);
        return redirect()->route('candidates.index');
    }
    public function destroy(Candidate $candidate)
    {
        $candidate->delete();
        return redirect()->route('candidates.index')->with('success', 'Candidato eliminado correctamente.');
    }
}
