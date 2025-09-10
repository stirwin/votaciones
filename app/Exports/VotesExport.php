<?php

namespace App\Exports;

use App\Models\Role;
use Maatwebsite\Excel\Concerns\WithMultipleSheets;

class VotesExport implements WithMultipleSheets
{
    public function sheets(): array
    {
        $sheets = [];
        
        $roles = Role::whereIn('name', ['docente', 'estudiante', 'egresado'])
            ->get()
            ->map(function ($role) {
                return new VotesRoleSheet($role);
            });

        return $roles->all();
    }
}