<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Spatie\Permission\Models\Role;

class UserController extends Controller
{
    public function index()
    {
        $usuarios = User::with('roles')->get();
        $roles = Role::all()->keyBy('id');

        return Inertia::render('Admin/Users/Index', [
            'usuariosData' => $usuarios,
            'roles'        => $roles,
        ]);
    }

    public function create()
    {
        $roles = Role::all();
        return Inertia::render('Admin/Users/Create', [
            'roles' => $roles,
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'documento'  => 'required|string|max:255|unique:users,documento',
            'email'      => 'required|email|max:255|unique:users,email',
            'first_name' => 'required|string|max:255',
            'last_name'  => 'required|string|max:255',
            'password'   => 'required|string|min:8|confirmed',
            'role_id'    => 'required|exists:roles,id',
        ]);

        $user = User::create([
            'documento'  => $data['documento'],
            'email'      => $data['email'],
            'first_name' => $data['first_name'],
            'last_name'  => $data['last_name'],
            'password'   => Hash::make($data['password']),
            'has_voted'  => false,
            'role_id'    => $data['role_id'],
        ]);

        // Asignar el rol usando Spatie
        $role = Role::find($data['role_id']);
        $user->assignRole($role->name);

        return redirect()->route('users.index')
                         ->with('success', 'Usuario creado correctamente.');
    }

    public function edit(User $user)
    {
        $roles = Role::all();
        return Inertia::render('Admin/Users/Edit', [
            'user'  => $user,
            'roles' => $roles,
        ]);
    }

    public function update(Request $request, User $user)
    {
        $data = $request->validate([
            'documento'  => 'required|string|max:255|unique:users,documento,' . $user->id,
            'email'      => 'required|email|max:255|unique:users,email,' . $user->id,
            'first_name' => 'required|string|max:255',
            'last_name'  => 'required|string|max:255',
            'password'   => 'nullable|string|min:8|confirmed',
            'role_id'    => 'required|exists:roles,id',
        ]);

        // Actualizar la información básica y el role_id
        $user->update([
            'documento'  => $data['documento'],
            'email'      => $data['email'],
            'first_name' => $data['first_name'],
            'last_name'  => $data['last_name'],
            'role_id'    => $data['role_id'],
        ]);

        // Si se proporcionó una nueva contraseña, actualizarla
        if (!empty($data['password'])) {
            $user->update(['password' => Hash::make($data['password'])]);
        }

        // Sincronizar el rol usando Spatie
        $role = Role::findOrFail($data['role_id']);
        $user->syncRoles([$role->name]);

        return redirect()->route('users.index')
                         ->with('success', 'Usuario actualizado correctamente.');
    }

    public function destroy(User $user)
    {
        try {
            $user->delete();
            return redirect()->route('users.index')
                             ->with('success', 'Usuario eliminado exitosamente.');
        } catch (\Exception $e) {
            return redirect()->route('users.index')
                             ->withErrors(['error' => 'Error al eliminar usuario: ' . $e->getMessage()]);
        }
    }

    public function downloadTemplate()
    {
        $templatePath = public_path('plantilla-importacion-usuarios.xlsx');

        if (!file_exists($templatePath)) {
            abort(404, 'Archivo plantilla no encontrado');
        }

        return response()->download($templatePath);
    }
}
