<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Role;
use App\Models\Actividad;
use App\Models\ActividadSemestre;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Role as ModelsRole;

class AdminController extends Controller
{
    public function dashboard(Request $request)
    {
        // Obtener estadísticas generales
        $totalUsers = User::count();
        $totalRoles = ModelsRole::count();
        $totalActivities = Actividad::count();

        $stats = [
            'totalUsers' => $totalUsers,
            'totalRoles' => $totalRoles,
            'totalActivities' => $totalActivities,
        ];

        // Obtener usuarios registrados para el filtro
        $allUsers = User::orderBy('name')->get()->map(function ($user) {
            return [
                'id' => $user->id,
                'name' => $user->name,
            ];
        });

        // Obtener actividad reciente
        $query = ActividadSemestre::with(['user', 'actividad'])
            ->orderBy('created_at', 'desc');

        // Filtrar por usuario si se especifica
        if ($request->filled('user_id') && $request->input('user_id') !== 'all') {
            $query->where('user_id', $request->input('user_id'));
        }

        // Filtrar por ciclo si se especifica
        if ($request->filled('ciclo') && $request->input('ciclo') !== 'all') {
            $query->whereHas('actividad', function ($q) use ($request) {
                $q->where('ciclo', $request->input('ciclo'));
            });
        }

        $recentActivities = $query->get()->map(function ($activity) {
            return [
                'id' => $activity->id,
                'description' => $activity->actividad->nombre,
                'ciclo' => $activity->actividad->ciclo,
                'realizado' => $activity->realizado,
                'archivo' => $activity->archivo,
                'created_at' => $activity->created_at->format('d/m/Y H:i'),
                'user' => [
                    'id' => $activity->user->id,
                    'name' => $activity->user->name,
                ],
            ];
        });

        // Obtener usuarios registrados para la tabla
        $users = User::with('roles')->get()->map(function ($user) {
            return [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->roles->pluck('name')->join(', '),
            ];
        });

        // Datos para gráfica de actividades por ciclo
        $actividadesPorCiclo = [
            [
                'ciclo' => 'PLANEAR',
                'completadas' => ActividadSemestre::whereHas('actividad', function ($q) {
                    $q->where('ciclo', 'PLANEAR');
                })->where('realizado', true)->count(),
                'pendientes' => ActividadSemestre::whereHas('actividad', function ($q) {
                    $q->where('ciclo', 'PLANEAR');
                })->where('realizado', false)->count(),
            ],
            [
                'ciclo' => 'HACER',
                'completadas' => ActividadSemestre::whereHas('actividad', function ($q) {
                    $q->where('ciclo', 'HACER');
                })->where('realizado', true)->count(),
                'pendientes' => ActividadSemestre::whereHas('actividad', function ($q) {
                    $q->where('ciclo', 'HACER');
                })->where('realizado', false)->count(),
            ],
            [
                'ciclo' => 'VERIFICAR',
                'completadas' => ActividadSemestre::whereHas('actividad', function ($q) {
                    $q->where('ciclo', 'VERIFICAR');
                })->where('realizado', true)->count(),
                'pendientes' => ActividadSemestre::whereHas('actividad', function ($q) {
                    $q->where('ciclo', 'VERIFICAR');
                })->where('realizado', false)->count(),
            ],
            [
                'ciclo' => 'ACTUAR',
                'completadas' => ActividadSemestre::whereHas('actividad', function ($q) {
                    $q->where('ciclo', 'ACTUAR');
                })->where('realizado', true)->count(),
                'pendientes' => ActividadSemestre::whereHas('actividad', function ($q) {
                    $q->where('ciclo', 'ACTUAR');
                })->where('realizado', false)->count(),
            ],
        ];

        // Datos para gráfica de progreso general
        $progresoGeneral = [
            [
                'name' => 'PLANEAR',
                'value' => $this->calcularProgresoPromedio('PLANEAR'),
            ],
            [
                'name' => 'HACER',
                'value' => $this->calcularProgresoPromedio('HACER'),
            ],
            [
                'name' => 'VERIFICAR',
                'value' => $this->calcularProgresoPromedio('VERIFICAR'),
            ],
            [
                'name' => 'ACTUAR',
                'value' => $this->calcularProgresoPromedio('ACTUAR'),
            ],
        ];

        // Datos para gráfica de tendencias
        $tendenciasActividades = collect(range(6, 0))->map(function ($days) {
            $fecha = now()->subDays($days)->format('Y-m-d');
            return [
                'fecha' => $fecha,
                'actividades' => ActividadSemestre::whereDate('created_at', $fecha)
                    ->where('realizado', true)
                    ->count(),
            ];
        })->values()->all();

        // Datos para gráfica de progreso por usuario
        $progresoUsuarios = User::all()->map(function ($user) {
            $totalActividades = ActividadSemestre::where('user_id', $user->id)->count();
            $actividadesCompletadas = ActividadSemestre::where('user_id', $user->id)
                ->where('realizado', true)
                ->count();

            return [
                'name' => $user->name,
                'completionRate' => $totalActividades > 0
                    ? round(($actividadesCompletadas / $totalActividades) * 100, 2)
                    : 0,
            ];
        })->values()->all();

        // Datos para gráfica de actividades por usuario
        $actividadesPorUsuario = User::all()->map(function ($user) {
            return [
                'name' => $user->name,
                'actividades' => ActividadSemestre::where('user_id', $user->id)
                    ->where('realizado', true)
                    ->count(),
            ];
        })->values()->all();

        // Verifica que los datos estén siendo enviados
        //\Log::info('Actividades por usuario:', ['data' => $actividadesPorUsuario]);

        return Inertia::render('Admin/AdminDashboard', [
            'stats' => $stats,
            'recentActivities' => $recentActivities,
            'users' => $users,
            'allUsers' => $allUsers,
            'selectedUserId' => $request->user_id ?: null,
            'actividadesPorUsuario' => $actividadesPorUsuario,
            'actividadesPorCiclo' => $actividadesPorCiclo,
            'progresoGeneral' => $progresoGeneral,
            'tendenciasActividades' => $tendenciasActividades,
        ]);
    }

    private function calcularProgresoPromedio($ciclo)
    {
        $actividades = ActividadSemestre::whereHas('actividad', function ($q) use ($ciclo) {
            $q->where('ciclo', $ciclo);
        })->get();

        if ($actividades->isEmpty()) {
            return 0;
        }

        return ($actividades->where('realizado', true)->count() / $actividades->count()) * 100;
    }
}
