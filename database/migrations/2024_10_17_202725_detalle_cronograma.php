<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('detalle_cronograma', function (Blueprint $table) {
            $table->unsignedBigInteger('cronograma_id');
            $table->unsignedBigInteger('actividad_id');
            $table->foreign('cronograma_id')->references('id')->on('cronogramas')->onDelete('cascade');
            $table->foreign('actividad_id')->references('id')->on('actividades')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('detalle_cronograma');
    }
};
