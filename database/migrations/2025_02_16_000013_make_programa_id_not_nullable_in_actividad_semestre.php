<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class MakeProgramaIdNotNullableInActividadSemestre extends Migration
{
    /**
     * Ejecuta la migración.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('actividad_semestre', function (Blueprint $table) {
            // Convertir la columna programa_id a NOT NULL
            $table->unsignedBigInteger('programa_id')->nullable(false)->change();
        });
    }

    /**
     * Reversa la migración.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('actividad_semestre', function (Blueprint $table) {
            // Revertir a que la columna permita nulos
            $table->unsignedBigInteger('programa_id')->nullable()->change();
        });
    }
} 