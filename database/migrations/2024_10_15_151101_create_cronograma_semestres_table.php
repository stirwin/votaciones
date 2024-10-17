<?php

use App\Models\Cronograma_semestre;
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
        Schema::create('cronograma_semestres', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('cronograma_id');
            $table->enum('semestre', Cronograma_semestre::SEMESTRES);
            $table->boolean('realizado')->default(false);
            $table->string('archivo')->nullable();
            $table->timestamps();

            $table->foreign('cronograma_id')->references('id')->on('cronogramas')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cronograma_semestres');
    }
};
