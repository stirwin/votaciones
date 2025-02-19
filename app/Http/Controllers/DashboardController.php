<?php

namespace App\Http\Controllers;

use App\Models\Actividad;
use App\Models\ActividadSemestre;
use App\Models\Programa;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $userId = auth()->id();
        $user = auth()->user(); // Obtén el objeto de usuario autenticado
    
        // Recupera los roles del usuario
        $roles = $user->getRoleNames(); // Devuelve una colección de nombres de roles
        
        // Obtener los programas del usuario
        $programas = $user->programas;

        // Obtener el programa activo, o establecer el primer programa si no hay uno seleccionado
        $programaActivo = $request->session()->get('programa_id', $programas->first()->id ?? null);

        // Si no hay programa activo, redirigir o manejar el caso
     //   if (is_null($programaActivo)) {
     //       return Inertia::render('Dashboard', [
     //           'error' => 'No hay programas disponibles.', // Pasar el mensaje de error
     //       ]);
     //   }

        // Obtener actividades del ciclo 'PLANEAR' y verificar el progreso del usuario actual
        $actividadesPlanear = Actividad::where('ciclo', 'PLANEAR')
            ->with(['progresoUsuario' => function ($query) use ($userId, $programaActivo) {
                $query->where('user_id', $userId)
                      ->where('programa_id', $programaActivo);
            }, 'cronogramas' => function ($query) use ($userId, $programaActivo) {
                $query->where('user_id', $userId)
                      ->where('programa_id', $programaActivo);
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

        // Obtener actividades para el ciclo 'VERIFICAR'
        $actividadesVerificar = Actividad::where('ciclo', 'VERIFICAR')
            ->with(['progresoUsuario' => function ($query) use ($userId, $programaActivo) {
                $query->where('user_id', $userId)
                      ->where('programa_id', $programaActivo);
            }, 'cronogramas' => function ($query) use ($userId, $programaActivo) {
                $query->where('user_id', $userId)
                      ->where('programa_id', $programaActivo);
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

        return Inertia::render('Dashboard', [
            'programas' => $programas,
            'programaActivo' => $programaActivo,
            'actividadesPlanear' => $actividadesPlanear,
            'actividadesVerificar' => $actividadesVerificar,
            'auth' => [
                'user' => $user,
                'roles' => $roles,
            ],
        ]);
    }
}
