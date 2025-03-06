<?php

use App\Http\Controllers\ActividadesController;
use App\Http\Controllers\ActividadSemestreController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\AlertsController;
use App\Http\Controllers\ProgressController;
use App\Http\Controllers\ChatController;
use App\Http\Controllers\CicloPHVAController;
use App\Http\Controllers\CronogramasController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProgramaController;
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

// Redirigir la ruta raíz al login
Route::get('/', function () {
    return redirect()->route('login');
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
    Route::get('/actividades', [ActividadesController::class, 'index']);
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

    Route::middleware(['auth', 'verified'])->prefix('api')->group(function () {
        // Ruta para obtener actividades filtradas por ciclo
        Route::get('/actividades', [ActividadesController::class, 'index']);
        Route::get('/actividades/byCiclo/{ciclo}', [ActividadesController::class, 'getByCiclo']);

        // Rutas para cronogramas
        Route::post('/cronograma', [CronogramasController::class, 'store'])->name('api.cronograma.store');
        Route::get('/cronograma/{cronograma}', [CronogramasController::class, 'show']);
        Route::get('/cronograma', [CronogramasController::class, 'showAll']);
        //  Route::get('/cronogramas/export', [CronogramasController::class, 'export'])->name('api.cronogramas.export');
        Route::get('/cronogramas/export', [CronogramasController::class, 'exportCronogramas']);
        // Ruta para eliminar cronogramas
        Route::delete('/cronogramas/{id}', [CronogramasController::class, 'destroy'])->name('api.cronogramas.destroy');
        // Ruta para obtener las estadísticas del ciclo "Hacer" en cards
        Route::get('/hacer/stats', [CicloPHVAController::class, 'getHacerStats']);
        // Ruta para obtener las estadísticas del ciclo "Actuar" en cards
        Route::get('/actuar/stats', [CicloPHVAController::class, 'getActuarStats']);
        // Ruta para obtener las estadísticas de todos los ciclos
        Route::get('/actuar/progress', [CicloPHVAController::class, 'getCycleProgress'])->name('api.actuar.progress');
        // Ruta para obtener las estadísticas del ciclo "Hacer" semestres faltantes y realizados
        Route::get('/hacer/progress', [CicloPHVAController::class, 'getHacerProgress'])->name('api.hacer.progress');
        // Ruta para obtener las estadísticas de todas las actividades
        Route::get('/actividades/realizadasPorCiclo', [CicloPHVAController::class, 'getActividadesRealizadasPorCiclo']);
        Route::get('cronogramas/recent', [CronogramasController::class, 'getRecentActivities'])->name('cronogramas.recent');
        // Ruta para obtener las estadísticas de todas las actividades
        Route::get('actuar-activated', [ActividadSemestreController::class, 'isActuarActivated']);
        //get actividades hacer
        Route::get('hacer/progreso-actividades', [CicloPHVAController::class, 'getProgresoActividadesHacer'])->name('api.hacer.progress.actividades');
        Route::get('/progreso', [ProgressController::class, 'getProgress']);
        Route::get('hacer/progressemestre', [CicloPHVAController::class, 'getHacerProgressPerSemester']);
        Route::post('actividad-semestre/upload', [ActividadSemestreController::class, 'uploadFile']);
        Route::delete('actividad-semestre/delete/{actividadId}/{semestre}', [ActividadSemestreController::class, 'deleteFile']);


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
        Route::get('/', [AdminController::class, 'dashboard'])->name('admin.dashboard');

        // Gestión de roles
        Route::resource('roles', RoleController::class)->except(['show']);

        // Gestión de usuarios
        // Gestión de usuarios
        Route::get('users', [UserController::class, 'index'])->name('users.index');
        Route::post('users', [UserController::class, 'store'])->name('users.store');
        Route::put('users/{user}', [UserController::class, 'update'])->name('users.update');
        Route::delete('users/{user}', [UserController::class, 'destroy'])->name('users.destroy');
        Route::post('users/{user}/assign-role', [UserController::class, 'assignRole'])->name('users.assignRole');

        //Gestion de programas
        Route::get('programas', [ProgramaController::class, 'index'])->name('programas.index');
        Route::post('programas', [ProgramaController::class, 'store'])->name('programas.store');
        Route::put('programas/{programa}', [ProgramaController::class, 'update'])->name('programas.update');
        Route::delete('programas/{programa}', [ProgramaController::class, 'destroy'])->name('programas.destroy');
       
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

Route::middleware(['auth'])->get('/api/cycle-info', [AlertsController::class, 'getCycleInfo'])->name('api.cycle-info');

Route::middleware(['auth'])->post('/api/chat', [ChatController::class, 'generateReport'])->name('chat.generate');


/*
|--------------------------------------------------------------------------
| Rutas de PARA EL CAMBIO DE PROGRAMA
|--------------------------------------------------------------------------
|
| Aquí se incluyen las rutas para el cambio de programa.
|
*/


Route::post('/cambiar-programa', [ProgramaController::class, 'changeActive'])->name('programa.changeActive');

require __DIR__ . '/auth.php';
