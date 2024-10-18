<?php

use App\Http\Controllers\CicloPHVAController;
use App\Http\Controllers\CronogramasController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

//CICLO PHVA
Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
Route::get('/dashboard/ciclophva/hacer', [CicloPHVAController::class, 'hacer'])
    ->middleware(['auth'])
    ->name('ciclophva.hacer');

Route::get('/dashboard/cronograma', [CronogramasController::class, 'index'])
    ->middleware(['auth'])
    ->name('cronogramas.index');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// rutas para los componentes dinamicos
Route::middleware(['web', 'auth'])->prefix('api')->group(function () {
    Route::get('/cronograma/{cronograma}', [CronogramasController::class, 'show']);
    Route::get('/cronograma', [CronogramasController::class, 'showAll']);
});

require __DIR__.'/auth.php';
