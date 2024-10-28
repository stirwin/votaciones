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
            $currentYear = Carbon::now()->year;
            $today = Carbon::today();

            // Definir los ciclos con fechas dinámicas basadas en el año actual
            $cycles = [
                [
                    'name' => 'PLANEAR',
                    'start' => Carbon::createFromDate($currentYear, 7, 1),
                    'end' => Carbon::createFromDate($currentYear, 8, 31),
                ],
                [
                    'name' => 'HACER',
                    'start' => Carbon::createFromDate($currentYear, 9, 1),
                    'end' => Carbon::createFromDate($currentYear, 10, 31),
                ],
                [
                    'name' => 'VERIFICAR',
                    'start' => Carbon::createFromDate($currentYear, 11, 1),
                    'end' => Carbon::createFromDate($currentYear, 11, 30),
                ],
                [
                    'name' => 'ACTUAR',
                    'start' => Carbon::createFromDate($currentYear, 12, 1),
                    'end' => Carbon::createFromDate($currentYear, 12, 31),
                ],
                // Añade ciclos del próximo año si es necesario
            ];

            $currentCycle = null;
            $nextCycle = null;

            foreach ($cycles as $index => $cycle) {
                if ($today->between($cycle['start'], $cycle['end'])) {
                    $currentCycle = $cycle;
                    $nextIndex = ($index + 1) % count($cycles);
                    $nextCycle = $cycles[$nextIndex];
                    break;
                } elseif ($today->lessThan($cycle['start'])) {
                    $nextCycle = $cycle;
                    break;
                }
            }

            if (!$currentCycle && !$nextCycle) {
                $nextCycle = $cycles[0];
            }

            $userId = Auth::id();

            // Ajustar las consultas utilizando 'responsables' en lugar de 'users'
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

            // Formatear las fechas antes de enviarlas al frontend
            if ($currentCycle) {
                $currentCycle['start'] = $currentCycle['start']->format('Y-m-d');
                $currentCycle['end'] = $currentCycle['end']->format('Y-m-d');
            }

            if ($nextCycle) {
                $nextCycle['start'] = $nextCycle['start']->format('Y-m-d');
                $nextCycle['end'] = $nextCycle['end']->format('Y-m-d');
            }

            return response()->json([
                'currentCycle' => $currentCycle,
                'nextCycle' => $nextCycle,
                'currentCycleActivities' => $currentCycleActivities,
                'nextCycleActivities' => $nextCycleActivities,
            ]);
        } catch (\Exception $e) {
            \Log::error('Error en getCycleInfo: ' . $e->getMessage());
            return response()->json(['message' => 'Error al obtener información del ciclo'], 500);
        }
    }
}
