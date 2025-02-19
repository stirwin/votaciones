<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Actividad;

class ActividadSeeder extends Seeder
{
    public function run()
    {
        $actividades = [
            // Actividades PLANEAR
            [
                'nombre' => 'Formulación de núcleos problémicos (tener en cuenta el contexto, sujeto y concepto de estudio).',
                'descripcion' => 'Creación de una matriz con los núcleos problémicos por semestre.',
                'ciclo' => 'PLANEAR',
                'responsables' => 'Director de programa / Comité curricular',
            ],
            [
                'nombre' => 'Identifica los criterios de evaluación de las asignaturas asociados competencia, articulados a proyecto de aula para validación en Comité Curricular y ajuste de rúbrica.',
                'descripcion' => 'Elaboración y ajuste de rúbrica de evaluación para el proyecto docente.',
                'ciclo' => 'PLANEAR',
                'responsables' => 'Director de programa / Comité curricular',
            ],
            [
                'nombre' => 'Elaborar rúbrica con criterios de evaluación por asignatura',
                'descripcion' => 'Creación de rúbricas específicas para cada asignatura.',
                'ciclo' => 'PLANEAR',
                'responsables' => 'Director de programa / Comité curricular',
            ],
            [
                'nombre' => 'Desarrollar guías de proyectos de aula (Identificación del aporte de cada asignatura y explicación del producto a entregar por semestre).',
                'descripcion' => 'Creación de guías de proyectos de aula con apoyo del Comité Curricular.',
                'ciclo' => 'PLANEAR',
                'responsables' => 'Comité curricular con apoyo de la Dirección de pedagogía',
            ],
            [
                'nombre' => 'Definir líder de colectivo',
                'descripcion' => 'Selección del líder de colectivo con acta de Comité Curricular.',
                'ciclo' => 'PLANEAR',
                'responsables' => 'Director de programa / Comité curricular',
            ],
            [
                'nombre' => 'Elaborar un cronograma detallado de las actividades académicas y administrativas a desarrollar durante el periodo académico para gestionar el proyecto de aula. Asociar a este cronograma los requerimientos necesarios para su cumplimiento.',
                'descripcion' => 'Creación de un calendario detallado para gestionar el proyecto de aula.',
                'ciclo' => 'PLANEAR',
                'responsables' => 'Coordinador de proyecto de aula',
            ],
            [
                'nombre' => 'Revisar y actualizar los formatos para la gestión administrativa y académica de proyecto de aula (formatos de tutoria individual).',
                'descripcion' => 'Revisión y actualización de formatos administrativos y académicos.',
                'ciclo' => 'PLANEAR',
                'responsables' => 'Comité curricular',
            ],
            [
                'nombre' => 'Creación de los cursos de proyectos de aula por semestre en plataforma FERRUM',
                'descripcion' => 'Configuración de los cursos de proyectos de aula en la plataforma FERRUM.',
                'ciclo' => 'PLANEAR',
                'responsables' => 'Dirección de pedagogía',
            ],

            // Actividades HACER
            [
                'nombre' => 'Socialización de la planificación de proyectos de aula al colectivo docente (Núcleos problémicos, contexto, entrega de guías, rúbricas, cronograma, entre otros)',
                'descripcion' => 'Presentación de la planificación de proyectos de aula a los docentes, incluyendo núcleos problémicos, contexto y guías. Documento: Diapositivas de socialización y listas de asistencia.',
                'ciclo' => 'HACER',
                'responsables' => 'Coordinador de proyecto de aula y Líder del colectivo',
            ],
            [
                'nombre' => 'Socialización de la planificación de proyectos de aula estudiantes (Núcleos problémicos, contexto, guías, rúbricas, cronograma, entre otros)',
                'descripcion' => 'Presentación de la planificación de proyectos de aula a los estudiantes, incluyendo núcleos problémicos, contexto y guías.',
                'ciclo' => 'HACER',
                'responsables' => 'Líder del colectivo / Docentes del colectivo',
            ],
            [
                'nombre' => 'Observación del contexto (real, simulado, documental)',
                'descripcion' => 'Observación y análisis del contexto real, simulado o documental para el desarrollo del proyecto. Documento: Evidencias de la actividad realizada.',
                'ciclo' => 'HACER',
                'responsables' => 'Estudiantes - Docentes',
            ],
            [
                'nombre' => 'Desarrollo del entregable de proyecto de aula de acuerdo a los lineamientos definidos en la guía previamente entregada',
                'descripcion' => 'Desarrollo del entregable del proyecto de aula según los lineamientos establecidos en la guía. Documento: Entregables de primer y segundo avance.',
                'ciclo' => 'HACER',
                'responsables' => 'Estudiantes - Docentes',
            ],
            [
                'nombre' => 'Tutorías individuales',
                'descripcion' => 'Realización de tutorías individuales con los estudiantes para el desarrollo del proyecto. Documento: Registro de tutorías firmados.',
                'ciclo' => 'HACER',
                'responsables' => 'Estudiante - Docentes',
            ],
            [
                'nombre' => 'Tutorías colectivas',
                'descripcion' => 'Realización de tutorías colectivas con los estudiantes para el desarrollo del proyecto. Documento: Registro de tutorías firmados.',
                'ciclo' => 'HACER',
                'responsables' => 'Estudiante - Docentes',
            ],
            [
                'nombre' => 'Evaluación y retroalimentación de los entregables (rúbrica de evaluación de entregables)',
                'descripcion' => 'Evaluación de los entregables de los estudiantes y retroalimentación a través de la rúbrica. Documento: Rúbricas diligenciadas.',
                'ciclo' => 'HACER',
                'responsables' => 'Estudiantes - Docentes',
            ],
            [
                'nombre' => 'Sustentaciones de proyecto de aula',
                'descripcion' => 'Sustentación del proyecto de aula por parte de los estudiantes. Documento: Diapositivas o póster y listas de asistencia.',
                'ciclo' => 'HACER',
                'responsables' => 'Líder de colectivo - Estudiantes - Docentes',
            ],
            [
                'nombre' => 'Evaluación de la sustentación de proyecto de aula (rúbrica de evaluación de la sustentación)',
                'descripcion' => 'Evaluación de las sustentaciones de los estudiantes usando las rúbricas correspondientes. Documento: Rúbricas diligenciadas y firmadas.',
                'ciclo' => 'HACER',
                'responsables' => 'Líderes de colectivo',
            ],
            [
                'nombre' => 'Socialización de la evaluación de proyectos de aula',
                'descripcion' => 'Socialización de la evaluación de los proyectos de aula por parte del coordinador. Documento: Matriz de consolidación de notas.',
                'ciclo' => 'HACER',
                'responsables' => 'Coordinador de proyecto de aula',
            ],
            [
                'nombre' => 'Desarrollo de las encuestas de satisfacción',
                'descripcion' => 'Aplicación de encuestas de satisfacción a los estudiantes para evaluar el proyecto de aula. Documento: Encuestas.',
                'ciclo' => 'HACER',
                'responsables' => 'Estudiantes',
            ],
            [
                'nombre' => 'Presentación y socialización de informes de la gestión de la estrategia de proyecto de aula, debe incluir comparación entre lo planificado y lo ejecutado',
                'descripcion' => 'Presentación del informe final sobre la gestión de la estrategia del proyecto de aula, comparando lo planificado y lo ejecutado. Documento: Informe final y resultados de proyectos de aula.',
                'ciclo' => 'HACER',
                'responsables' => 'Coordinador de proyecto de aula',
            ],

            // Actividades VERIFICAR
            [
                'nombre' => 'Análisis de los resultados de las encuestas de satisfacción',
                'descripcion' => 'Revisión y análisis de los resultados obtenidos de las encuestas de satisfacción realizadas a los estudiantes. Documento: Acta de comité curricular.',
                'ciclo' => 'VERIFICAR',
                'responsables' => 'Dirección de programa / Comité curricular',
            ],
            [
                'nombre' => 'Análisis de informes de la gestión de la estrategia de proyecto de aula y de la comparación entre lo planificado y lo ejecutado',
                'descripcion' => 'Evaluación y comparación de los informes de gestión del proyecto de aula, analizando las diferencias entre lo planificado y lo ejecutado.',
                'ciclo' => 'VERIFICAR',
                'responsables' => 'Dirección de programa / Comité curricular',
            ],
            [
                'nombre' => 'Documento a tener en cuenta para la planificación: perfil de egreso, competencias específicas, resultados de aprendizaje',
                'descripcion' => 'Revisión de documentos clave como el perfil de egreso, competencias específicas y resultados de aprendizaje, que servirán de base para la planificación. Documento: Acta de comité curricular.',
                'ciclo' => 'VERIFICAR',
                'responsables' => 'Director de programa / Comité curricular',
            ],

            // Actividades ACTUAR
            [
                'nombre' => 'Identificación de acciones de mejora e intervención del proceso.',
                'descripcion' => 'a',
                'ciclo' => 'ACTUAR',
                'responsables' => 'Dirección de programa / Comité curricular',
            ],
        ];

        foreach ($actividades as $actividad) {
            Actividad::create($actividad);
        }
    }
}