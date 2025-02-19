<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddProgramaIdToActividadResponsable extends Migration
{
    public function up()
    {
        Schema::table('actividad_responsable', function (Blueprint $table) {
            $table->unsignedBigInteger('programa_id')->nullable()->after('user_id');
            $table->foreign('programa_id')
                  ->references('id')->on('programas')
                  ->onDelete('set null');
        });
    }

    public function down()
    {
        Schema::table('actividad_responsable', function (Blueprint $table) {
            $table->dropForeign(['programa_id']);
            $table->dropColumn('programa_id');
        });
    }
} 