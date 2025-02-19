import React from 'react';

export interface Programa {
  id: number;
  nombre: string;
  // Puedes agregar otras propiedades si es necesario.
}

export interface ProgramaSelectorProps {
  programas?: Programa[];
  selectedPrograma: number | string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  label?: string; // Texto opcional para el label
}

const ProgramaSelector: React.FC<ProgramaSelectorProps> = ({
  programas = [],
  selectedPrograma,
  onChange,
  label = "Programa:"
}) => {
  return (
    <div className="flex items-center space-x-2 w-72">
      <label htmlFor="programa" className="font-medium text-muted-foreground">
        {label}
      </label>
      <select
        id="programa"
        className="mt-1 block w-full rounded-md border border-gray-300 bg-white py-2 px-3 text-gray-700 shadow-sm focus:border-blue-500 focus:outline-none focus:ring focus:ring-blue-500"
        value={selectedPrograma}
        onChange={onChange}
      >
        <option value="" disabled selected>Seleccione el programa</option> {/* Opción por defecto */}
        {programas.map((programa) => (
          <option key={programa.id} value={programa.id}>
            {programa.nombre}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ProgramaSelector; 