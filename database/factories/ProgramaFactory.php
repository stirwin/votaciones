<?php

namespace Database\Factories;

use App\Models\Programa;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProgramaFactory extends Factory
{
    protected $model = Programa::class;

    public function definition()
    {
        return [
            'nombre'      => $this->faker->word,
            'descripcion' => $this->faker->sentence,
        ];
    }
} 