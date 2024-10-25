import React, { useState } from 'react';
import { Inertia } from '@inertiajs/inertia';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head } from '@inertiajs/react';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function HacerID({ actividad, actividadSemestres }) {
    const [semestres, setSemestres] = useState(actividadSemestres);

    const handleCheckboxChange = async (semestre, checked) => {
        // Actualizar el estado local
        setSemestres(prevSemestres =>
            prevSemestres.map(s =>
                s.semestre === semestre ? { ...s, realizado: checked } : s
            )
        );

        
        // Enviar la petición al servidor
        try {
            const response = await axios.post('/api/actividad-semestre/update', {
              actividad_id: actividad.id,
              realizado: checked,
              semestre: semestre,
            });
        
            if (response.data.success) {
              toast.success(response.data.message);
              console.log('Actividad actualizada correctamente.');
            } else {
              throw new Error(response.data.message || 'Error en la actualización');
            }
          } catch (error) {
            toast.error('Error al actualizar la actividad.');
            console.error('Error:', error);
          }
    };

    return (
        <DashboardLayout>
            <Head title={actividad.nombre}/>
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">{actividad.nombre}</h1>
            <p className="mb-6">{actividad.descripcion}</p>

            <table className="min-w-full bg-white border">
                <thead>
                    <tr>
                        <th className="py-2 px-4 border-b">Semestre</th>
                        <th className="py-2 px-4 border-b">Realizado</th>
                    </tr>
                </thead>
                <tbody>
                    {semestres.map(s => (
                        <tr key={s.semestre}>
                            <td className="py-2 px-4 border-b">{s.semestre}</td>
                            <td className="py-2 px-4 border-b text-center">
                                <input
                                    type="checkbox"
                                    checked={s.realizado}
                                    onChange={e => handleCheckboxChange(s.semestre, e.target.checked)}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </DashboardLayout>
    );
}
