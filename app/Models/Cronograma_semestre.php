<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Cronograma_semestre extends Model
{
    use HasFactory;

    const SEMESTRES = [
        'Semestre I',
        'Semestre II',
        'Semestre III',
        'Semestre IV',
        'Semestre V',
        'Semestre VI',
        'Semestre VII',
        'Semestre VIII',
        'Semestre IX',
        'Semestre X',
    ];

    /**
     * Get all of the cronogramas for the semestre
     *
     * @return \Illuminate\Database\Eloquent\Relations\HasMany
     */
    public function cronogramas(): HasMany
    {
        return $this->hasMany(Cronograma::class);
    }

}
