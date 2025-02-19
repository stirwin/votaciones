<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Programa extends Model
{
    use HasFactory;
    protected $fillable = [
        'nombre',
        'descripcion'
    ];

    // Relación: Un programa puede estar asignado a muchos usuarios
    public function usuarios()
    {
        return $this->belongsToMany(User::class, 'user_programa', 'programa_id', 'user_id');
    }
}
