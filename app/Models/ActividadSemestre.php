<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ActividadSemestre extends Model
{
    protected $table = 'actividad_semestre';

    protected $fillable = [
        'actividad_id',
        'semestre',
        'realizado',
        'archivo',
        'user_id',
        'programa_id',
    ];

   
    

   

    public function actividad()
    {
        return $this->belongsTo(Actividad::class, 'actividad_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
