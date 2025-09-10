<?php

namespace App\Exports;

use App\Models\Role;

class VotesRoleSheet extends VotesBaseExport
{
    protected $roleFilter;

    public function __construct(Role $role)
    {
        $this->roleFilter = $role;
    }

    public function title(): string
    {
        return ucfirst($this->roleFilter->name ?? 'Sin nombre');
    }
}