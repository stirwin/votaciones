<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('actividad_semestre', function (Blueprint $table) {
            // Cambiar el tipo de columna a text y permitir NULL
            $table->text('archivo')->nullable()->change();
        });
    }

    public function down()
    {
        // No revertir el tipo de columna a varchar(255) si hay datos largos
        Schema::table('actividad_semestre', function (Blueprint $table) {
            // Si decides revertir, asegúrate de que los datos sean compatibles
            // $table->string('archivo', 255)->nullable()->change();
        });
    }
};
