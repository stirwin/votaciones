<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Programa;
use Spatie\Permission\Models\Role;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        $users = User::with(['roles', 'programas'])->get();
        $roles = Role::all();
        $programas = Programa::all();

        return Inertia::render('Admin/Users/Index', [
            'users'    => $users,
            'roles'    => $roles,
            'programas'=> $programas,
        ]);
    }

    public function assignRole(Request $request, User $user)
    {
        $request->validate(['role' => 'required|exists:roles,name']);
        $user->syncRoles($request->role);
        return redirect()->route('users.index')->with('success', 'Rol asignado correctamente.');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name'           => 'required|string|max:255',
            'email'          => 'required|string|email|max:255|unique:users',
            'username'       => 'required|string|max:255|unique:users',
            'identificacion' => 'nullable|string|max:255|unique:users',
            'programa'       => 'nullable|string|max:255',
            'password'       => 'required|string|min:8|confirmed',
            'roles'          => 'array',
            'programas'      => 'nullable|array',
            'programas.*'    => 'exists:programas,id'
        ]);

        $user = User::create([
            'name'           => $request->name,
            'email'          => $request->email,
            'username'       => $request->username,
            'identificacion' => $request->identificacion,
            'programa'       => $request->programa,
            'password'       => Hash::make($request->password),
        ]);

        if ($request->roles) {
            $user->syncRoles($request->roles);
        }

        // Asignar programas al crear el usuario (opcional)
        if ($request->has('programas')) {
            $user->programas()->sync($request->programas);
        }

        return redirect()->route('users.index')->with('success', 'Usuario creado correctamente.');
    }
    

    public function update(Request $request, User $user)
    {
        $request->validate([
            'name'           => 'required|string|max:255',
            'email'          => 'required|string|email|max:255|unique:users,email,' . $user->id,
            'username'       => 'required|string|max:255|unique:users,username,' . $user->id,
            'identificacion' => 'nullable|string|max:255|unique:users,identificacion,' . $user->id,
            'programa'       => 'nullable|string|max:255',
            'password'       => 'nullable|string|min:8|confirmed',
            'roles'          => 'array',
            'programas'      => 'nullable|array',
            'programas.*'    => 'exists:programas,id'
        ]);

        $user->name           = $request->name;
        $user->email          = $request->email;
        $user->username       = $request->username;
        $user->identificacion = $request->identificacion;
        $user->programa       = $request->programa;

        if ($request->password) {
            $user->password = Hash::make($request->password);
        }

        $user->save();

        if ($request->roles) {
            $user->syncRoles($request->roles);
        }

        // Sincronizar la asignación de programas al usuario
        if ($request->has('programas')) {
            $user->programas()->sync($request->programas);
        } else {
            $user->programas()->sync([]);
        }

        return redirect()->route('users.index')->with('success', 'Usuario actualizado correctamente.');
    }
    

    public function destroy(User $user)
    {
        $user->delete();
        return redirect()->route('users.index')->with('success', 'Usuario eliminado correctamente.');
    }
}
