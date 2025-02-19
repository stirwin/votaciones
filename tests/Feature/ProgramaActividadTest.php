<?php

namespace Tests\Feature;

use App\Models\Actividad;
use App\Models\ActividadSemestre;
use App\Models\Programa;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProgramaActividadTest extends TestCase
{
    use RefreshDatabase;

    public function test_programa_id_is_saved_in_pivot_and_actividad_semestre_after_apiUpdate()
    {
        // Crear usuario, programa y actividad
        $user = User::factory()->create();
        $programa = Programa::factory()->create();
        $actividad = Actividad::factory()->create([
            'ciclo' => 'PLANEAR',
        ]);

        // Actuamos como el usuario autenticado
        $this->actingAs($user);

        // Adjuntar el programa al usuario (simulando lo que hace changeActive)
        $user->programas()->syncWithoutDetaching([$programa->id]);

        // Realizar la llamada a la API para actualizar la actividad
        $response = $this->postJson('/api/actividad-semestre/update', [
            'actividad_id' => $actividad->id,
            'realizado'    => true,
            // Para el ciclo PLANEAR asumimos que se utiliza 'General' como semestre
            'programa_id'  => $programa->id,
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'message' => 'Actividad actualizada correctamente.'
            ]);

        // Verificar que la tabla pivot actividad_responsable tenga el registro con programa_id correcto
        $this->assertDatabaseHas('actividad_responsable', [
            'actividad_id' => $actividad->id,
            'user_id'      => $user->id,
            'programa_id'  => $programa->id,
        ]);

        // Verificar que la tabla pivot user_programa tenga la relación
        $this->assertDatabaseHas('user_programa', [
            'user_id'     => $user->id,
            'programa_id' => $programa->id,
        ]);

        // Verificar que la tabla actividad_semestre tenga el registro correcto
        $this->assertDatabaseHas('actividad_semestres', [  // Nota: verifica el nombre de la tabla, puede ser 'actividad_semestre' o 'actividad_semestres'
            'actividad_id' => $actividad->id,
            'user_id'      => $user->id,
            'semestre'     => 'General',
            'programa_id'  => $programa->id,
            'realizado'    => true,
        ]);
    }
} 