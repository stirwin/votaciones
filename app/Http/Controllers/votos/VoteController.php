<?php

namespace App\Http\Controllers\votos;

use App\Http\Controllers\Controller;
use App\Models\Vote;
use Illuminate\Http\Request;


class VoteController extends Controller
{
    public function store(Request $request)
    {
        $user = auth()->user();

        if ($user->has_voted) {
            return redirect()->back()->with('error', 'Ya has votado.');
        }

        // Se espera recibir un objeto con organ_id => candidate_id (o null para voto en blanco)
        $votesData = $request->all();

        foreach ($votesData as $organId => $candidateId) {
            Vote::create([
                'user_id' => $user->id,
                'organ_id' => $organId,
                'candidate_id' => $candidateId, // puede ser null para voto en blanco
            ]);
        }

        // Marcar al usuario como que ya votó
        $user->update(['has_voted' => true]);

         // Retornamos una redirección completa usando Inertia::location() para evitar el error en la actualización
    return \Inertia\Inertia::location(route('dashboard'));
    }
}
