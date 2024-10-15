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
        Schema::create('forms', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->timestamps();
            $table->boolean('published')->default(false);
            $table->string('name');
            $table->text('description')->default('');
            $table->json('content')->default('[]');
            $table->integer('visits')->default(0);
            $table->integer('submissions')->default(0);
            $table->uuid('share_url')->unique();

            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
            $table->unique(['name', 'user_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('forms');
    }
};
