<?php

use App\Http\Controllers\ActividadesController;
use App\Http\Controllers\ActividadSemestreController;
use App\Http\Controllers\CicloPHVAController;
use App\Http\Controllers\CronogramasController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\UserController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Rutas Públicas
|--------------------------------------------------------------------------
|
| Aquí definimos las rutas que son accesibles sin necesidad de autenticación.
|
*/

// Página de bienvenida
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin'       => Route::has('login'),
        'canRegister'    => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion'     => PHP_VERSION,
    ]);
});

/*
|--------------------------------------------------------------------------
| Rutas Protegidas por Autenticación
|--------------------------------------------------------------------------
|
| Estas rutas requieren que el usuario esté autenticado.
|
*/

Route::middleware(['auth', 'verified'])->group(function () {
    // Panel de control (Dashboard)
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    /*
    |--------------------------------------------------------------------------
    | Ciclo PHVA
    |--------------------------------------------------------------------------
    */

    // Hacer
    Route::get('/dashboard/ciclophva/hacer', [CicloPHVAController::class, 'hacer'])
        ->name('ciclophva.hacer');
    Route::get('/dashboard/ciclophva/hacer/{id}', [CicloPHVAController::class, 'mostrarActividadHacer'])
        ->name('ciclophva.hacer.id');

    // Actuar
    Route::get('/dashboard/ciclophva/actuar', [CicloPHVAController::class, 'actuar'])
        ->name('ciclophva.actuar');

    /*
    |--------------------------------------------------------------------------
    | Cronogramas
    |--------------------------------------------------------------------------
    */

    Route::get('/dashboard/cronograma', [CronogramasController::class, 'index'])
        ->name('cronogramas.index');

        Route::get('/cronogramas/all', [CronogramasController::class, 'showAll']);
        Route::get('/cronogramas/{cronograma}', [CronogramasController::class, 'show']);
        Route::get('/actividades/byCiclo/{ciclo}', [ActividadesController::class, 'getByCiclo'])->name('actividades.byCiclo');

Route::post('/api/cronograma', [CronogramasController::class, 'store'])->name('api.cronograma.store');

    /*
    |--------------------------------------------------------------------------
    | Perfil de Usuario
    |--------------------------------------------------------------------------
    */

    Route::prefix('profile')->group(function () {
        Route::get('/', [ProfileController::class, 'edit'])->name('profile.edit');
        Route::patch('/', [ProfileController::class, 'update'])->name('profile.update');
        Route::delete('/', [ProfileController::class, 'destroy'])->name('profile.destroy');
    });

    /*
    |--------------------------------------------------------------------------
    | Rutas de API para Componentes Dinámicos
    |--------------------------------------------------------------------------
    |
    | Estas rutas proporcionan datos para componentes dinámicos en la aplicación.
    |
    */

    Route::prefix('api')->group(function () {
        Route::get('/cronograma/{cronograma}', [CronogramasController::class, 'show']);
        Route::get('/cronograma', [CronogramasController::class, 'showAll']);
    });

    /*
    |--------------------------------------------------------------------------
    | Rutas de Administración
    |--------------------------------------------------------------------------
    |
    | Rutas protegidas por el middleware 'role:admin' y con el prefijo '/admin'.
    |
    */

    Route::middleware(['role:admin'])->prefix('admin')->group(function () {
        // Panel de administración
        Route::get('/', function () {
            return Inertia::render('Admin/AdminDashboard');
        })->name('admin.dashboard');

        // Gestión de roles
        Route::resource('roles', RoleController::class)->except(['show']);

        // Gestión de usuarios
        // Gestión de usuarios
        Route::get('users', [UserController::class, 'index'])->name('users.index');
        Route::post('users', [UserController::class, 'store'])->name('users.store');
        Route::put('users/{user}', [UserController::class, 'update'])->name('users.update');
        Route::delete('users/{user}', [UserController::class, 'destroy'])->name('users.destroy');
        Route::post('users/{user}/assign-role', [UserController::class, 'assignRole'])->name('users.assignRole');
    });
});

/*
|--------------------------------------------------------------------------
| Rutas de Autenticación
|--------------------------------------------------------------------------
|
| Aquí se incluyen las rutas de autenticación generadas por Laravel Breeze.
|
*/

/*
|--------------------------------------------------------------------------
| Rutas de ACTIVIDADES SEMESTRE
|--------------------------------------------------------------------------
|
| Aquí se incluyen las rutas de autenticación generadas por Laravel Breeze.
|
*/

Route::post('/api/actividad-semestre/update', [ActividadSemestreController::class, 'apiUpdate'])
    ->name('actividad_semestre.update')
    ->middleware('auth');

   

require __DIR__ . '/auth.php';
