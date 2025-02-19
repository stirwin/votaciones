<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class MakeProgramaIdNullableInActividadSemestre extends Migration
{
    /**
     * Ejecuta la migración.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('actividad_semestre', function (Blueprint $table) {
            $table->unsignedBigInteger('programa_id')->nullable()->change();
        });
    }

    /**
     * Revierte la migración.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('actividad_semestre', function (Blueprint $table) {
            $table->unsignedBigInteger('programa_id')->nullable(false)->change();
        });
    }
} 