<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class AdminUserSeeder extends Seeder
{
    public function run()
    {
        // Se crea o se recupera el usuario con email 'admin@gestionpda.com'
        $user = User::firstOrCreate(
            ['email' => 'admin@gestionpda.com'],
            [
                'name'              => 'Administrador',
                'username'          => 'stirwin',
                'password'          => Hash::make('1007251827'),
                'email_verified_at' => now(),
            ]
        );

        // Se crea o se recupera el rol "admin" (asegúrate de que el guard name coincide con el de tu proyecto,
        // normalmente es 'web')
        $role = Role::firstOrCreate(
            ['name' => 'admin'],
            ['guard_name' => 'web']
        );

        // Se asigna el rol al usuario si aún no lo tiene
        if (!$user->hasRole($role)) {
            $user->assignRole($role);
        }

        $this->command->info("Usuario administrador creado/existente: {$user->username}");
        $this->command->warn("Contraseña: 1007251827");
    }
}
