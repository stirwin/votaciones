<?php

namespace App\Http\Controllers;

use App\Models\Actividad;
use App\Models\ActividadSemestre;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $userId = auth()->id();
        $user = auth()->user(); // Obtén el objeto de usuario autenticado
    
        // Recupera los roles del usuario
        $roles = $user->getRoleNames(); // Devuelve una colección de nombres de roles
    
        // Obtener actividades del ciclo 'PLANEAR' y verificar el progreso del usuario actual
        $actividadesPlanear = Actividad::where('ciclo', 'PLANEAR')
            ->with(['progresoUsuario' => function ($query) use ($userId) {
                $query->where('user_id', $userId);
            }, 'cronogramas' => function ($query) use ($userId) {
                $query->where('user_id', $userId);  // Filtrar cronogramas por usuario
            }])
            ->get()
            ->map(function ($actividad) {
                // Obtener cronograma específico del usuario actual
                $cronogramaUsuario = $actividad->cronogramas->first();
    
                return [
                    'id' => $actividad->id,
                    'nombre' => $actividad->nombre,
                    'descripcion' => $actividad->descripcion,
                    'responsables' => $actividad->responsables,
                    'ciclo' => $actividad->ciclo,
                    'created_at' => $actividad->created_at,
                    'fecha_inicio' => $cronogramaUsuario?->fecha_inicio ?? null,
                    'fecha_fin' => $cronogramaUsuario?->fecha_fin ?? null,
                    'progresoUsuario' => $actividad->progresoUsuario ? [
                        'realizado' => $actividad->progresoUsuario->realizado,
                        'archivo' => $actividad->progresoUsuario->archivo,
                    ] : null,
                ];
            });
    
        // Repetir para otros ciclos si es necesario
        $actividadesVerificar = Actividad::where('ciclo', 'VERIFICAR')
            ->with(['progresoUsuario' => function ($query) use ($userId) {
                $query->where('user_id', $userId);
            }, 'cronogramas' => function ($query) use ($userId) {
                $query->where('user_id', $userId);
            }])
            ->get()
            ->map(function ($actividad) {
                $cronogramaUsuario = $actividad->cronogramas->first();
    
                return [
                    'id' => $actividad->id,
                    'nombre' => $actividad->nombre,
                    'descripcion' => $actividad->descripcion,
                    'responsables' => $actividad->responsables,
                    'ciclo' => $actividad->ciclo,
                    'created_at' => $actividad->created_at,
                    'fecha_inicio' => $cronogramaUsuario?->fecha_inicio ?? null,
                    'fecha_fin' => $cronogramaUsuario?->fecha_fin ?? null,
                    'progresoUsuario' => $actividad->progresoUsuario ? [
                        'realizado' => $actividad->progresoUsuario->realizado,
                        'archivo' => $actividad->progresoUsuario->archivo,
                    ] : null,
                ];
            });
    
        // Renderizar la vista con los datos, incluyendo roles
        return Inertia::render('Dashboard', [
            'actividadesPlanear' => $actividadesPlanear,
            'actividadesVerificar' => $actividadesVerificar,
            'auth' => [
                'user' => $user,
                'roles' => $roles,
            ],
        ]);
    }
}
