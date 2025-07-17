<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Carbon\Carbon;
use App\Models\Actividad;
use Illuminate\Support\Facades\Auth;

class AlertsController extends Controller
{
    public function getCycleInfo()
    {
        try {
            // Obtener el año actual
            $now = Carbon::now('America/Bogota');
            $currentYear = $now->year;
            $semester = $now->month <= 7 ? 1 : 2;  // Cambiar a mes 7 (julio) para delimitar entre semestres
            $academicPeriod = "{$currentYear}-{$semester}";
            
            // Nueva configuración de ciclos por semestre
            $cycles = [
                // Primer Semestre (Enero - Julio)
                $currentYear.'-1' => [
                    [
                        'name' => 'PLANEAR',
                        'start' => Carbon::create($currentYear, 1, 1),
                        'end' => Carbon::create($currentYear, 2, 15)
                    ],
                    [
                        'name' => 'HACER',
                        'start' => Carbon::create($currentYear, 2, 16),
                        'end' => Carbon::create($currentYear, 4, 15)
                    ],
                    [
                        'name' => 'VERIFICAR',
                        'start' => Carbon::create($currentYear, 4, 16),
                        'end' => Carbon::create($currentYear, 5, 15)
                    ],
                    [
                        'name' => 'ACTUAR',
                        'start' => Carbon::create($currentYear, 5, 16),
                        'end' => Carbon::create($currentYear, 7, 31)
                    ]
                ],
                // Segundo Semestre (Agosto - Diciembre)
                $currentYear.'-2' => [
                    [
                        'name' => 'PLANEAR',
                        'start' => Carbon::create($currentYear, 8, 1),
                        'end' => Carbon::create($currentYear, 9, 15)
                    ],
                    [
                        'name' => 'HACER',
                        'start' => Carbon::create($currentYear, 9, 16),
                        'end' => Carbon::create($currentYear, 11, 15)
                    ],
                    [
                        'name' => 'VERIFICAR',
                        'start' => Carbon::create($currentYear, 11, 16),
                        'end' => Carbon::create($currentYear, 12, 15)
                    ],
                    [
                        'name' => 'ACTUAR',
                        'start' => Carbon::create($currentYear, 12, 16),
                        'end' => Carbon::create($currentYear + 1, 1, 31)  // Termina en enero del siguiente año
                    ]
                ]
            ];

            $currentSemesterCycles = $cycles[$academicPeriod] ?? [];
            $currentCycle = null;
            $nextCycle = null;

            foreach ($currentSemesterCycles as $index => $cycle) {
                if ($now->between($cycle['start'], $cycle['end'])) {
                    $currentCycle = $cycle;
                    $nextCycle = $currentSemesterCycles[$index + 1] ?? null;
                    break;
                } elseif ($now->lessThan($cycle['start'])) {
                    $nextCycle = $cycle;
                    break;
                }
            }
            
            // Si no estamos en ningún ciclo del semestre actual y no hay ciclo siguiente,
            // buscar el primer ciclo del siguiente semestre académico
            if (!$currentCycle && !$nextCycle) {
                $nextSemester = $semester === 1 ? $currentYear.'-2' : ($currentYear + 1).'-1';
                $nextCycle = $cycles[$nextSemester][0] ?? null;
            }

            $userId = Auth::id();

            $currentCycleActivities = $currentCycle ? Actividad::where('ciclo', $currentCycle['name'])
                ->whereHas('responsables', function ($query) use ($userId) {
                    $query->where('user_id', $userId);
                })
                ->get(['id', 'nombre']) : collect();

            $nextCycleActivities = $nextCycle ? Actividad::where('ciclo', $nextCycle['name'])
                ->whereHas('responsables', function ($query) use ($userId) {
                    $query->where('user_id', $userId);
                })
                ->get(['id', 'nombre']) : collect();

            $formatCycle = function ($cycle) {
                if (!$cycle) return null;
                return [
                    'name' => $cycle['name'],
                    'start' => $cycle['start']->format('Y-m-d'),
                    'end' => $cycle['end']->format('Y-m-d')
                ];
            };

            return response()->json([
                'currentCycle' => $formatCycle($currentCycle),
                'nextCycle' => $formatCycle($nextCycle),
                'academicPeriod' => $academicPeriod,
                'currentCycleActivities' => $currentCycleActivities,
                'nextCycleActivities' => $nextCycleActivities,
                'currentTime' => $now->toDateTimeString()
            ]);
        } catch (\Exception $e) {
            \Log::error('Error en getCycleInfo: ' . $e->getMessage());
            return response()->json(['message' => 'Error al obtener información del ciclo'], 500);
        }
    }
}