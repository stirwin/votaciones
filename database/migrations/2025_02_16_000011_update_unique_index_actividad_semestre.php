<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class UpdateUniqueIndexActividadSemestre extends Migration
{
    public function up()
    {
        Schema::table('actividad_semestre', function (Blueprint $table) {
            // Elimina la restricción actual (asegúrate que el nombre del índice coincida)
            $table->dropUnique('actividad_semestre_unique');
            // Crea una nueva restricción única que incluya también 'programa_id'
            $table->unique(['actividad_id', 'semestre', 'user_id', 'programa_id'], 'actividad_semestre_unique');
        });
    }

    public function down()
    {
        Schema::table('actividad_semestre', function (Blueprint $table) {
            $table->dropUnique('actividad_semestre_unique');
            $table->unique(['actividad_id', 'semestre', 'user_id'], 'actividad_semestre_unique');
        });
    }
} 