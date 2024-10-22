<?php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RolePermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Crear permisos (evitando duplicados)
        $permissions = ['crear', 'eliminar', 'editar', 'ver', 'cargar', 'administrador'];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission]);
        }

        // Crear roles (evitando duplicados) y asignar permisos
        $roleAdmin = Role::firstOrCreate(['name' => 'admin']);
        $roleEditor = Role::firstOrCreate(['name' => 'editor']);

        // Asignar todos los permisos al rol admin
        $roleAdmin->syncPermissions(Permission::all());

        // Asignar permisos específicos al rol editor
        $roleEditor->syncPermissions(['crear', 'editar']);
    }
}
