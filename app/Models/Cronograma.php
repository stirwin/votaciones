<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Cronograma extends Model
{
    use HasFactory;

    /**
     * The actividades that belong to the Cronograma
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsToMany
     */
    public function actividades(): BelongsToMany
    {
        return $this->belongsToMany(Actividad::class, 'detalle_cronograma', 'cronograma_id', 'actividad_id');
    }
}
