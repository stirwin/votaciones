<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use App\Models\ActividadSemestre;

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



    
     // Relación con ActividadSemestre
     public function actividadSemestres()
     {
         return $this->hasMany(ActividadSemestre::class, 'actividad_id');
     }
 
     // Relación para obtener el progreso del usuario actual
     public function progresoUsuario()
     {
         return $this->hasOne(ActividadSemestre::class, 'actividad_id')
                     ->where('user_id', auth()->id());
     }

  
    public function responsables(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'actividad_responsable', 'actividad_id', 'user_id')
        ->withPivot('programa_id');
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
