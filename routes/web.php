<?php
use App\Exports\UsersExport;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\CandidateController;
use App\Http\Controllers\Admin\OrganController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\UserImportController;
use App\Http\Controllers\votos\VoteController;

use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;


/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/
// Ruta raíz: redirige al panel de admin o al dashboard según el rol del usuario
Route::get('/', function () {
    if (Auth::check()) {
        $user = Auth::user();
        if ($user->hasAnyRole(['admin', 'coadmin'])) {
            return redirect()->route('admin.dashboard');
        }
        return redirect()->route('dashboard');
    }
    return Inertia::render('Auth/Login');
});

Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::post('/vote', [VoteController::class, 'store'])->name('vote.store');
});


Route::middleware(['auth', 'role:admin|coadmin'])->group(function () {
    Route::get('/admin', [AdminDashboardController::class, 'index'])->name('admin.dashboard');
    Route::get('/admin/votes', [AdminDashboardController::class, 'exportVotes'])->name('votes.export');
});


Route::middleware(['auth', 'role:admin'])->prefix('admin')->group(function () {
    Route::resource('users', UserController::class)->names('users');   
    Route::resource('candidates', CandidateController::class)
    ->except(['create', 'edit'])
    ->middleware(['auth', 'verified']);
    Route::resource('organs', OrganController::class);
    
});


Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::get('/users/export', function () {
    return Excel::download(new UsersExport, 'usuarios.xlsx');
})->name('users.export');

// Mantén esto limpio
// Cambia la definición de la ruta a:
Route::post('/admin/users/import', [UserImportController::class, 'import'])->name('users.import');

Route::get('/users/import-template', [UserController::class, 'downloadTemplate'])
    ->name('users.import.template');


require __DIR__.'/auth.php';
