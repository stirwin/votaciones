<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class RemoveUsuarioIdAndArchivoEvidenciaFromActividadSemestre extends Migration
{
    /**
     * Ejecuta las migraciones.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('actividad_semestre', function (Blueprint $table) {
            // Eliminamos las columnas duplicadas
            $table->dropColumn('usuario_id');
            $table->dropColumn('archivo_evidencia');
        });
    }

    /**
     * Revierte las migraciones.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('actividad_semestre', function (Blueprint $table) {
            // Se vuelven a agregar las columnas eliminadas
            $table->unsignedBigInteger('usuario_id')->nullable();
            $table->string('archivo_evidencia')->nullable();
        });
    }
} 