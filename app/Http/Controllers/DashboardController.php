<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\Organ;
use App\Models\Candidate;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $organs = Organ::all();

        $candidatesByOrgan = [];
        $organsWithCandidates = collect();

        foreach ($organs as $organ) {
            $candidates = Candidate::where('organ_id', $organ->id)
                ->where('role_id', $user->role_id)
                ->get();

            // Solo agregamos el órgano si tiene candidatos
            if ($candidates->isNotEmpty()) {
                $organsWithCandidates->push($organ);
                $candidatesByOrgan[$organ->id] = $candidates;
            }
        }

        return Inertia::render('Dashboard', [
            'organs' => $organsWithCandidates, // Solo órganos con candidatos
            'candidatesByOrgan' => $candidatesByOrgan,
            'hasVoted' => $user->has_voted,
            'userRole' => auth()->user()->roles->first()->name ?? 'user',
        ]);
    }
}
