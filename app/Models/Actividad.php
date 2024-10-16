<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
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

    /**
     * Get all of the cronogramas for the Actividad
     *
     * @return \Illuminate\Database\Eloquent\Relations\HasMany
     */
    public function cronogramas(): HasMany
    {
        return $this->hasMany(Cronograma::class);
    }

    /**
     * Get the user that owns the Actividad
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
