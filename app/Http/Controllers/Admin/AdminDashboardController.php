<?php

namespace App\Http\Controllers\Admin;

use App\Exports\VotesExport;
use App\Http\Controllers\Controller;
use App\Models\Organ;
use App\Models\Candidate;
use App\Models\Role;
use App\Models\User;
use App\Models\Vote;
use Inertia\Inertia;
use Inertia\Response;
use Maatwebsite\Excel\Facades\Excel;

class AdminDashboardController extends Controller
{
    public function index(): \Inertia\Response
    {
      
        $user = auth()->user();

        // Recupera los roles del usuario
        $roles = $user->getRoleNames(); // Devuelve una colección de nombres de roles

        // Datos generales
        $totalVotantes = User::count();
        $votosEmitidos = Vote::count();
        // Por ejemplo, medimos participación según usuarios que votaron:
        $votantesUnicos = Vote::distinct('user_id')->count();
        $participacion = $totalVotantes > 0 ? round(($votantesUnicos / $totalVotantes) * 100, 1) : 0;
        $ultimaActualizacion = now()->toDateTimeString();

        // Roles a considerar (ajusta según tu sistema)
        $rolesToShow = Role::whereIn('name', ['estudiante', 'docente', 'egresado'])->get();

        // Para cada órgano, agrupamos los candidatos por rol, e incluimos los votos en blanco
        $consejos = Organ::all()->map(function ($organ) use ($rolesToShow) {
            $resultados = [];
            foreach ($rolesToShow as $role) {
                // Obtener candidatos para este órgano y rol, con el conteo de votos
                $candidates = Candidate::where('organ_id', $organ->id)
                    ->where('role_id', $role->id)
                    ->withCount('votes')
                    ->get();
                
                // Obtener votos en blanco para este órgano y rol, asumiendo que la relación con usuario permite filtrar por role_id
                $blankVotes = Vote::where('organ_id', $organ->id)
                    ->whereNull('candidate_id')
                    ->whereHas('user', function($query) use ($role) {
                        $query->where('role_id', $role->id);
                    })
                    ->count();
                
                // Total de votos para este grupo (candidatos + votos en blanco)
                $totalVotos = $candidates->sum('votes_count') + $blankVotes;
                
                // Mapea cada candidato con su porcentaje
                $mappedCandidates = $candidates->map(function ($candidato) use ($totalVotos) {
                    $porcentaje = $totalVotos > 0 ? round(($candidato->votes_count / $totalVotos) * 100, 0) : 0;
                    return [
                        'id' => $candidato->id,
                        'nombre' => $candidato->first_name . ' ' . $candidato->last_name,
                        'votos' => $candidato->votes_count,
                        'porcentaje' => $porcentaje,
                        'foto' => $candidato->photo,
                    ];
                });
                
                // Si hay votos en blanco, añádelos como opción adicional
                if ($blankVotes > 0) {
                    $porcentajeBlank = $totalVotos > 0 ? round(($blankVotes / $totalVotos) * 100, 0) : 0;
                    $mappedCandidates->push([
                        'id' => null,
                        'nombre' => 'Voto en Blanco',
                        'votos' => $blankVotes,
                        'porcentaje' => $porcentajeBlank,
                        'foto' => null,
                    ]);
                }
                
                $resultados[$role->name] = [
                    'total_votos' => $totalVotos,
                    'candidatos' => $mappedCandidates,
                    'nombre_rol' => $role->name,
                    'rol_id' => $role->id,
                ];
            }
            return [
                'id' => $organ->id,
                'nombre' => $organ->name,
                'roles' => $resultados, // La clave se llama roles
            ];
        });

        $estadisticasVotacion = [
            'totalVotantes' => $totalVotantes,
            'votosEmitidos' => $votosEmitidos,
            'participacion' => $participacion,
            'ultimaActualizacion' => $ultimaActualizacion,
            'consejos' => $consejos,
        ];

        return Inertia::render('Admin/Dashboard', [
            'estadisticasVotacion' => $estadisticasVotacion,
           
        ]);
    }
    
    public function exportVotes()
    {   
        try {
            // Genera un identificador único
            $uniqueId = uniqid();
            return Excel::download(new VotesExport, "votaciones_{$uniqueId}.xlsx");
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Error al exportar votaciones: ' . $e->getMessage());
        }
    }
}

