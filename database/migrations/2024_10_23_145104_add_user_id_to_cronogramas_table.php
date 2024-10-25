<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddUserIdToCronogramasTable extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('cronogramas', function (Blueprint $table) {
            $table->unsignedBigInteger('user_id')->after('id');

            // Agregar la clave foránea
            $table->foreign('user_id')
                  ->references('id')
                  ->on('users')
                  ->onDelete('cascade');

            // Opcional: Agregar una restricción única si cada usuario debe tener un cronograma único
            // $table->unique('user_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('cronogramas', function (Blueprint $table) {
            // Eliminar la restricción única si se agregó
            // $table->dropUnique(['user_id']);

            // Eliminar la clave foránea
            $table->dropForeign(['user_id']);

            // Eliminar la columna
            $table->dropColumn('user_id');
        });
    }
}
