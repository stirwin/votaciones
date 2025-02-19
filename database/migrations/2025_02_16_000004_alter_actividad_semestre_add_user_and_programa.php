<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AlterActividadSemestreAddUserAndPrograma extends Migration
{
    public function up()
    {
        Schema::table('actividad_semestre', function (Blueprint $table) {
            $table->unsignedBigInteger('usuario_id')->nullable()->after('realizada');
            $table->unsignedBigInteger('programa_id')->nullable()->after('usuario_id');
            // Campo opcional para almacenar el archivo de evidencia subido
            $table->text('archivo_evidencia')->nullable()->after('programa_id');

            $table->foreign('usuario_id')
                  ->references('id')->on('users')
                  ->onDelete('cascade');

            $table->foreign('programa_id')
                  ->references('id')->on('programas')
                  ->onDelete('set null');
        });
    }

    public function down()
    {
        Schema::table('actividad_semestre', function (Blueprint $table) {
            $table->dropForeign(['usuario_id']);
            $table->dropForeign(['programa_id']);
            $table->dropColumn(['usuario_id', 'programa_id', 'archivo_evidencia']);
        });
    }
} 