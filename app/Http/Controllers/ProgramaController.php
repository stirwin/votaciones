<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\Programa;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;

class ProgramaController extends Controller
{
    public function index(Request $request)
    {
        $programas = Programa::all();

        // Renderizamos la vista con Inertia, enviando la lista de programas
        return Inertia::render('Admin/Programas/Index', [
            'programas' => $programas,
        ]);
    }

    /**
     * Almacena un nuevo programa.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function store(Request $request)
    {
        // Validación de los datos enviados
        $validator = Validator::make($request->all(), [
            'nombre'      => 'required|string|max:255',
            'descripcion' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'errors' => $validator->errors(),
            ], 422);
        }

        // Creación del nuevo programa
        $programa = Programa::create([
            'nombre'      => $request->nombre,
            'descripcion' => $request->descripcion,
        ]);

        return response()->json([
            'programa' => $programa,
            'message'  => 'Programa creado exitosamente.',
        ], 201);
    }

    /**
     * Actualiza un programa existente.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Programa      $programa
     * @return \Illuminate\Http\JsonResponse
     */
    public function update(Request $request, Programa $programa)
    {
        // Validación de los datos enviados
        $validator = Validator::make($request->all(), [
            'nombre'      => 'required|string|max:255',
            'descripcion' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'errors' => $validator->errors(),
            ], 422);
        }

        // Actualización del programa
        $programa->update([
            'nombre'      => $request->nombre,
            'descripcion' => $request->descripcion,
        ]);

        return response()->json([
            'programa' => $programa,
            'message'  => 'Programa actualizado correctamente.',
        ]);
    }

    /**
     * Elimina un programa.
     *
     * @param  \App\Models\Programa  $programa
     * @return \Illuminate\Http\JsonResponse
     */
    public function destroy(Programa $programa)
    {
        $programa->delete();

        return response()->json([
            'message' => 'Programa eliminado exitosamente.',
        ]);
    }






   /**
     * Cambia el programa activo del usuario.
     *
     * Este método valida que el ID del programa exista, lo guarda en la sesión
     * y responde en formato JSON si la petición lo requiere (por ejemplo, desde axios)
     * o redirige hacia atrás para peticiones normales/Inertia.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response|\Illuminate\Http\JsonResponse
     */
    public function changeActive(Request $request)
    {
      
        $request->validate([
            'programa_id' => 'required|exists:programas,id',
        ]);

        $programaId = $request->input('programa_id');

        // Guardar en sesión
        $request->session()->put('programa_id', $programaId);
        
        // Obtener el usuario autenticado
        $user = Auth::user();
        
        // Forzar al IDE a reconocer que $user es instancia de App\Models\User
        /** @var \App\Models\User $user */
        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Usuario no autenticado.'
            ]);
        }

        // Depurar: Mostrar los programas asociados al usuario antes del sync
     //   \Log::debug('Programas del usuario ANTES del syncWithoutDetaching:', $user->programas()->get()->toArray());

        // Actualiza o adjunta el programa al usuario (si la relación ya existe, se mantendrá y solo se añadirá si no existe)
        $user->programas()->syncWithoutDetaching([$programaId]);

        // Depurar: Verificar que el programa se haya agregado tras el sync
        $programasActualizados = $user->programas()->get();
       // \Log::debug('Programas del usuario DESPUÉS del syncWithoutDetaching:', $programasActualizados->toArray());

        if ($request->expectsJson()) {
            return response()->json([
                'success'     => true,
                'message'     => 'Programa actualizado correctamente.',
                'programa_id' => $programaId,
            ]);
        }

        return redirect()->back()->with('success', 'Programa actualizado correctamente.');
    }
}
