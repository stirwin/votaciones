<?php

namespace App\Http\Controllers;

use App\Models\Actividad;
use App\Models\ActividadSemestre;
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

    public function actuar()
    {
        // Obtener todas las actividades del ciclo "ACTUAR"
        $actividadesActuar = Actividad::where('ciclo', 'ACTUAR')->get();

        // Renderizar la vista de Inertia con las actividades de "Actuar"
        return Inertia::render('CicloPHVA/Actuar', [
            'actividadesActuar' => $actividadesActuar,
        ]);
    }

    // Nuevo método para mostrar la actividad detallada
    public function mostrarActividadHacer($id)
    {
        // Obtener la actividad por ID y ciclo "HACER"
        $actividad = Actividad::where('id', $id)
            ->where('ciclo', 'HACER')
            ->firstOrFail();

        // Obtener los semestres asociados a esta actividad para el usuario actual
        $actividadSemestres = ActividadSemestre::where('actividad_id', $id)
            ->where('user_id', auth()->id())
            ->get();

        // Crear una lista de semestres con su estado de realización
        $semestres = [
            'Semestre I',
            'Semestre II',
            'Semestre III',
            'Semestre IV',
            'Semestre V',
            'Semestre VI',
            'Semestre VII',
            'Semestre VIII',
            'Semestre IX',
            'Semestre X',
        ];

        $actividadSemestresData = [];

        foreach ($semestres as $semestre) {
            $semestreData = $actividadSemestres->firstWhere('semestre', $semestre);

            $actividadSemestresData[] = [
                'semestre' => $semestre,
                'realizado' => $semestreData ? $semestreData->realizado : false,
            ];
        }

        // Renderizar la vista con los datos de la actividad y los semestres
        return Inertia::render('CicloPHVA/HacerID', [
            'actividad' => $actividad,
            'actividadSemestres' => $actividadSemestresData,
        ]);
    }
}
