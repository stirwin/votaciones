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
            $semester = $now->month <= 6 ? 1 : 2;
            $academicPeriod = "{$currentYear}-{$semester}";
            

            $cycles = [
                $currentYear.'-1' => [
                    [
                        'name' => 'PLANEAR',
                        'start' => Carbon::create($currentYear, 1, 1),
                        'end' => Carbon::create($currentYear, 3, 31)
                    ],
                    [
                        'name' => 'HACER',
                        'start' => Carbon::create($currentYear, 4, 1),
                        'end' => Carbon::create($currentYear, 6, 30)
                    ]
                ],
                $currentYear.'-2' => [
                    [
                        'name' => 'VERIFICAR',
                        'start' => Carbon::create($currentYear, 7, 1),
                        'end' => Carbon::create($currentYear, 9, 30)
                    ],
                    [
                        'name' => 'ACTUAR',
                        'start' => Carbon::create($currentYear, 10, 1),
                        'end' => Carbon::create($currentYear, 12, 31)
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