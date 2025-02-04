<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run()
    {
        User::firstOrCreate(
            ['email' => 'admin@gestionpda.com'],
            [
                'name' => 'Administrador',
                'username' => 'stirwin',
                'password' => Hash::make('1007251827'),
                'role' => 'admin',
                'email_verified_at' => now(),
            ]
        );

        $this->command->info('Usuario administrador creado/existente:');
        $this->command->warn('Usuario: stirwin');
        $this->command->warn('Contraseña: 1007251827');
    }
}
