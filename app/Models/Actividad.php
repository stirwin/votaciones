<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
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
     * Get the semestres that owns the Actividades
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function semestres(): BelongsTo
    {
        return $this->belongsTo(Actividad_semestre::class);
    }

    /**
     * The usuarios that belong to the Actividad
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsToMany
     */
    public function responsables(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'actividad_responsable', 'actividad_id', 'user_id');
    }

    /**
     * The cronogramas that belong to the Actividad
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsToMany
     */
    public function cronogramas(): BelongsToMany
    {
        return $this->belongsToMany(Cronograma::class, 'detalle_cronograma', 'actividad_id', 'cronograma_id');
    }
}
