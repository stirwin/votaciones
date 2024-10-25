<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Cronograma extends Model
{
    protected $table = 'cronogramas';

    protected $fillable = [
        'fecha_inicio',
        'fecha_fin',
        'user_id',
    ];

    public function actividades()
    {
        return $this->belongsToMany(Actividad::class, 'detalle_cronograma', 'cronograma_id', 'actividad_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
