<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Cronograma extends Model
{
    use HasFactory;

    /**
     * Get the activities that owns the Cronograma
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function actividad(): BelongsTo
    {
        return $this->belongsTo(Actividad::class);
    }

    /**
     * Get the semestres that owns the Cronograma
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function semestres(): BelongsTo
    {
        return $this->belongsTo(Cronograma_semestre::class);
    }
}
