<?php

namespace App\Http\Controllers;

use App\Models\Actividad;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CicloPHVAController extends Controller
{
    public function hacer()
    {
        // Obtener todas las actividades del ciclo "HACER"
        $actividadesHacer = Actividad::where('ciclo', 'HACER')->get();

        // Renderizar la vista de Inertia con las actividades de "Hacer"
        return Inertia::render('CicloPHVA/Hacer', [
            'actividadesHacer' => $actividadesHacer,
        ]);
    }
}
