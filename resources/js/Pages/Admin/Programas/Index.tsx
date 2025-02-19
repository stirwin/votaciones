import React, { useState } from 'react';
import { Inertia } from '@inertiajs/inertia';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';

interface Programa {
  id: number;
  nombre: string;
  descripcion?: string;
}

interface ProgramasProps {
  programas: Programa[];
}

export default function ProgramasIndex({ programas: initialProgramas }: ProgramasProps) {
  // Estado para la lista de programas
  const [programas, setProgramas] = useState<Programa[]>(initialProgramas);
  // Estados para controlar la apertura de los modales de creación y edición
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  // Estado para el programa seleccionado para editar
  const [selectedPrograma, setSelectedPrograma] = useState<Programa | null>(null);
  // Estados para los inputs del formulario (se reutilizan tanto para crear como para editar)
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');

  // Abre el modal de creación y limpia campos
  const openCreateModal = () => {
    setNombre('');
    setDescripcion('');
    setIsCreateOpen(true);
  };

  // Abre el modal de edición con los datos del programa seleccionado
  const openEditModal = (programa: Programa) => {
    setSelectedPrograma(programa);
    setNombre(programa.nombre);
    setDescripcion(programa.descripcion || '');
    setIsEditOpen(true);
  };

  // Cierra ambos modales
  const closeCreateModal = () => setIsCreateOpen(false);
  const closeEditModal = () => {
    setIsEditOpen(false);
    setSelectedPrograma(null);
  };

  // Manejar el submit para crear un programa
 // Manejar el submit para crear un programa
const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Se ajusta la URL para incluir /admin ya que la ruta está definida con ese prefijo en web.php
      const response = await axios.post('/admin/programas', { nombre, descripcion });
      // Se espera que la respuesta retorne el programa creado
      const newPrograma = response.data.programa;
      setProgramas([...programas, newPrograma]);
      toast.success(response.data.message || 'Programa creado exitosamente.');
      closeCreateModal();
    } catch (error) {
      console.error("Error al crear programa", error);
      toast.error('Error al crear programa.');
    }
  };
 // Manejar el submit para editar un programa
const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPrograma) return;
    try {
      // Se ajusta la URL para incluir /admin ya que la ruta está definida así en web.php
      const response = await axios.put(`/admin/programas/${selectedPrograma.id}`, { nombre, descripcion });
      const updatedPrograma = response.data.programa;
      setProgramas(programas.map(p => (p.id === updatedPrograma.id ? updatedPrograma : p)));
      toast.success(response.data.message || 'Programa actualizado correctamente.');
      closeEditModal();
    } catch (error) {
      console.error("Error al editar programa", error);
      toast.error('Error al editar programa.');
    }
  };

  // Manejo de eliminación (opcional)
  const handleDelete = async (programaId: number) => {
    if (confirm("¿Seguro que deseas eliminar este programa?")) {
      try {
        await axios.delete(`/admin/programas/${programaId}`);
        setProgramas(programas.filter(p => p.id !== programaId));
        toast.success('Programa eliminado exitosamente.');
      } catch (error) {
        console.error("Error al eliminar programa", error);
        toast.error('Error al eliminar programa.');
      }
    }
  };

  return (
    <AdminLayout>
      <Head title="Programas" />
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Gestión de Programas</h1>
        <Button onClick={openCreateModal}>Crear Programa</Button>

        <table className="min-w-full mt-4 border-collapse">
          <thead>
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Nombre</th>
              <th className="border p-2">Descripción</th>
              <th className="border p-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {programas.map(programa => (
              <tr key={programa.id}>
                <td className="border p-2">{programa.id}</td>
                <td className="border p-2">{programa.nombre}</td>
                <td className="border p-2">{programa.descripcion}</td>
                <td className="border p-2">
                  <Button onClick={() => openEditModal(programa)} variant="outline">
                    Editar
                  </Button>
                  <Button
                    onClick={() => handleDelete(programa.id)}
                    variant="destructive"
                    className="ml-2"
                  >
                    Eliminar
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Modal para crear programa */}
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Crear Programa</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateSubmit}>
              <div className="my-2">
                <label className="block mb-1">Nombre</label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="border p-2 w-full"
                  required
                />
              </div>
              <div className="my-2">
                <label className="block mb-1">Descripción</label>
                <textarea
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  className="border p-2 w-full"
                />
              </div>
              <div className="flex justify-end mt-4">
                <Button type="button" onClick={closeCreateModal} variant="outline" className="mr-2">
                  Cancelar
                </Button>
                <Button type="submit">Guardar</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        {/* Modal para editar programa */}
        <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Editar Programa</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleEditSubmit}>
              <div className="my-2">
                <label className="block mb-1">Nombre</label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="border p-2 w-full"
                  required
                />
              </div>
              <div className="my-2">
                <label className="block mb-1">Descripción</label>
                <textarea
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  className="border p-2 w-full"
                />
              </div>
              <div className="flex justify-end mt-4">
                <Button type="button" onClick={closeEditModal} variant="outline" className="mr-2">
                  Cancelar
                </Button>
                <Button type="submit">Actualizar</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}