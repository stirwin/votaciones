<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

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
}
