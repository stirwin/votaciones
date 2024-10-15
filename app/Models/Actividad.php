<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Actividad extends Model
{
    use HasFactory;

    protected $table = 'actividades';

    protected $fillable = [
        'nombre',
        'descripcion',
        'ciclo',
        'responsables'
    ];

    const CICLOS = [
        'PLANEAR',
        'HACER',
        'VERIFICAR',
        'ACTUAR',
        'OTRO'
    ];

    public function cronogramas(): HasMany
    {
        return $this->hasMany(Cronograma::class);
    }
}
