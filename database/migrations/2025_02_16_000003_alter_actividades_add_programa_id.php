<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Asegúrate que el nombre de la clase sea único en todo el proyecto
 class AlterActividadesAddProgramaId extends Migration
{
    public function up()
    {
        Schema::table('actividades', function (Blueprint $table) {
            $table->unsignedBigInteger('programa_id')->nullable()->after('archivo');
            $table->foreign('programa_id')
                  ->references('id')->on('programas')
                  ->onDelete('set null');
        });
    }

    public function down()
    {
        Schema::table('actividades', function (Blueprint $table) {
            $table->dropForeign(['programa_id']);
            $table->dropColumn('programa_id');
        });
    }
} 