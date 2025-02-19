<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Programa;

class ProgramaSeeder extends Seeder
{
    public function run()
    {
        $faculties = [
            'DEC. C. ECONÓM. ADVAS CTABLES' => [
                'ADMINISTRACIÓN DE EMPRESAS',
                'ADMINISTRACIÓN DE EMPRESAS C.I',
                'CONTADURÍA PÚBLICA C.I',
                'ADMINISTRACIÓN EN SEGURIDAD Y SALUD EN EL TRABAJO',
                'TECNOLOGÍA EN GESTIÓN LOGÍSTICA',
                'TECNOLOGÍA EN ADMINISTRACIÓN DE MERCADEO',
                'TECNOLOGÍA EN GESTIÓN DE NEGOCIOS INTERNACIONALES',
                'TECNOLOGÍA EN GESTIÓN FINANCIERA',
                'TECNOLOGÍA EN ADMINISTRACIÓN DE NEGOCIOS INTERNACIONALES',
                'TECNOLOGÍA EN ADMINISTRACIÓN FINANCIERA',
                'CONTADURÍA PÚBLICA',
                'TECNOLOGÍA EN CONTABILIDAD SISTEMATIZADA',
                'TECNOLOGÍA EN GESTIÓN TURÍSTICA Y HOTELERA',
                'TECNOLOGÍA EN GESTIÓN DE MERCADEO Y VENTAS',
                'TECNOLOGÍA EN ADMINISTRACIÓN LOGÍSTICA',
                'TECNOLOGÍA EN GESTIÓN LOGÍSTICA Y PORTUARIA',
                'TECNOLOGÍA EN GESTIÓN DE MARKETING'
            ],
            'DECANATURA DE INGENIERÍA' => [
                'INGENIERÍA INDUSTRIAL',
                'TECNOLOGÍA EN GESTIÓN AMBIENTAL INDUSTRIAL',
                'TECNOLOGÍA EN DESARROLLO DE SOFTWARE',
                'TECNOLOGÍA EN OPERACIÓN DE PLANTAS Y PROCESOS INDUSTRIALES',
                'TECNOLOGÍA EN PRODUCCIÓN INDUSTRIAL',
                'INGENIERÍA DE PROCESOS',
                'INGENIERÍA INDUSTRIAL C.I',
                'TECNOLOGÍA EN CONTROL DE CALIDAD',
                'TECNOLOGÍA EN INSTRUMENTACIÓN Y CONTROL DE PROCESO',
                'TECNOLOGÍA EN SEGURIDAD E HIGIENE OCUPACIONAL',
                'INGENIERÍA DE SISTEMAS',
                'TECNOLOGÍA EN DESARROLLO DE SISTEMAS DE INFORMACIÓN',
                'INGENIERÍA CIVIL',
                'INGENIERÍA AMBIENTAL',
                'TECNOLOGÍA EN CONTROL ELECTRÓNICO DE PROCESOS',
                'INGENIERÍA ELECTRÓNICA',
                'TECNOLOGÍA EN INSTRUMENTACIÓN INDUSTRIAL'
            ],
            'DEC. CIENCIAS SOCIALES Y HUMANAS' => [
                'PSICOLOGÍA',
                'DERECHO CONVENIO MEDELLÍN',
                'DERECHO',
                'TRABAJO SOCIAL'
            ]
        ];

        foreach ($faculties as $faculty => $programs) {
            foreach ($programs as $program) {
                Programa::create([
                    'nombre' => $program,
                    'descripcion' => $faculty
                ]);
            }
        }
    }
} 