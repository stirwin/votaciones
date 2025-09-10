<?php

namespace App\Exports;

use App\Models\User;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class UsersExport implements FromCollection, WithHeadings
{
    public function collection()
    {
        return User::all()->map(function($user) {
            return [
               
                'Documento' => $user->documento,
                'Nombre' => $user->first_name,
                'Apellido' => $user->last_name,
                'Email' => $user->email,
                'Rol' => $user->role->name ?? 'Sin rol',
              
            ];
        });
    }

    public function headings(): array
    {
        return [
           
            'Documento',
            'Nombre',
            'Apellido',
            'Email',
            'Rol',
           
        ];
    }
}