<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Actividad;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        // Recupera todas las actividades
        $actividadesPlanear = Actividad::where('ciclo', 'PLANEAR')->get();
        $actividadesVerificar = Actividad::where('ciclo', 'VERIFICAR')->get();
        $actividadesActuar = Actividad::where('ciclo', 'ACTUAR')->get();
        

        // Renderiza la vista con los datos de actividades
        return Inertia::render('Dashboard', [
            'actividadesPlanear' => $actividadesPlanear,
            'actividadesVerificar' => $actividadesVerificar,
            'actividadesActuar' => $actividadesActuar,
        ]);
    }
}
