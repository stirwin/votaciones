import React, { useState, FormEvent } from 'react';
import { usePage, router, useForm, Head } from '@inertiajs/react';
import { PageProps } from '@inertiajs/core';
import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import AdminLayout from '@/Layouts/AdminLayout';
import { ChevronDown, Edit, Plus, Trash2, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

// Types
interface Organ {
    id: number;
    name: string;
    status: 'activo' | 'inactivo';
    candidates_count?: number;
}

interface FlashMessage {
    success?: string;
    error?: string;
}

interface OrgansPageProps extends PageProps {
    organs: Organ[];
    flash?: FlashMessage;
}

type OrganFormData = {
    name: string;
};

// StatusBadge component with TypeScript
type StatusBadgeProps = {
    status: 'activo' | 'inactivo';
};

function StatusBadge({ status }: StatusBadgeProps) {
    return (
        <div
            className={`px-2 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1 ${status === "activo" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                }`}
        >
            {status === "activo" ? (
                <>
                    <span className="h-2 w-2 rounded-full bg-green-500"></span>
                    <span>Activo</span>
                </>
            ) : (
                <>
                    <span className="h-2 w-2 rounded-full bg-gray-500"></span>
                    <span>Inactivo</span>
                </>
            )}
        </div>
    )
}

export default function OrgansIndex({ organs }: OrgansPageProps) {
    const { flash = {} } = usePage<OrgansPageProps>().props;

    // Estados para controlar el diálogo (modal) en cada acción
    const [createOpen, setCreateOpen] = useState<boolean>(false);
    const [editOpen, setEditOpen] = useState<boolean>(false);
    const [deleteOpen, setDeleteOpen] = useState<boolean>(false);
    const [selectedOrgan, setSelectedOrgan] = useState<Organ | null>(null);

    // Usar useForm para el formulario de creación
    const createForm = useForm<OrganFormData>({
        name: '',
    });

    // Usar useForm para el formulario de edición
    const editForm = useForm<OrganFormData>({
        name: '',
    });

    // Funciones para abrir modales y definir el órgano seleccionado
    const openEdit = (organ: Organ) => {
        setSelectedOrgan(organ);
        editForm.setData('name', organ.name);
        setEditOpen(true);
    };

    const openDelete = (organ: Organ) => {
        setSelectedOrgan(organ);
        setDeleteOpen(true);
    };

    // Función para manejar la creación
    const handleCreate = (e: FormEvent) => {
        e.preventDefault();
        createForm.post(route('organs.store'), {
            onSuccess: () => {
                setCreateOpen(false);
                createForm.reset();
            },
        });
    };

    // Función para manejar la edición
    const handleEdit = (e: FormEvent) => {
        e.preventDefault();
        if (!selectedOrgan) return;
        
        editForm.put(route('organs.update', selectedOrgan.id), {
            onSuccess: () => {
                setEditOpen(false);
            },
        });
    };

    // Función para manejar la eliminación
    const handleDelete = () => {
        if (!selectedOrgan) return;
        
        router.delete(route('organs.destroy', selectedOrgan.id), {
            onSuccess: () => {
                setDeleteOpen(false);
            },
        });
    };

    return (

        <AdminLayout>
            <div className="p-6">
                <Head title="Organos" />
                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-bold text-gray-800">Órganos y Consejos</h2>
                        {/* Botón para crear un órgano */}
                        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
                            <DialogTrigger asChild>
                                <Button className="bg-blue-600 hover:bg-blue-700">
                                    <Plus className="h-4 w-4 mr-2" />
                                    Nuevo Consejo
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="bg-white p-6 rounded-md shadow-lg">
                                <DialogHeader>
                                    <DialogTitle>Crear Órgano</DialogTitle>
                                </DialogHeader>
                                <form onSubmit={handleCreate}>
                                    <div className="mb-4">
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                                            Nombre
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            value={createForm.data.name}
                                            onChange={e => createForm.setData('name', e.target.value)}
                                            className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                            required
                                        />
                                        {createForm.errors.name && (
                                            <div className="text-red-500 text-sm mt-1">{createForm.errors.name}</div>
                                        )}
                                    </div>
                                    <div className="flex justify-end space-x-2">
                                        <DialogClose asChild>
                                            <Button type="button" variant="outline">Cancelar</Button>
                                        </DialogClose>
                                        <Button
                                            type="submit"
                                            disabled={createForm.processing}
                                        >
                                            {createForm.processing ? 'Guardando...' : 'Guardar'}
                                        </Button>
                                    </div>
                                </form>
                            </DialogContent>
                        </Dialog>
                    </div>

                    {flash.success && <p className="mb-4 text-green-600">{flash.success}</p>}

                    {/* CLista de órganos */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {organs.map((organ) => (
                            <Card key={organ.id}>
                                <CardHeader className="pb-2">
                                    <div className="flex justify-between items-start">
                                        <CardTitle>{organ.name}</CardTitle>
                                        <div className="px-2 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1
                                        bg-green-100 text-green-700">
                                             <span className="h-2 w-2 rounded-full bg-green-500"></span>
                                             <span>Activo</span>

                                        </div>
                                    </div>
                                    <CardDescription>Máximo órgano de gobierno institucional</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center justify-between py-2">
                                        <div className="flex items-center gap-2">
                                            <Users className="h-5 w-5 text-gray-400" />
                                            <span className="text-sm text-gray-600">3 candidatos</span>
                                        </div>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="outline" size="sm">
                                                    Acciones <ChevronDown className="h-4 w-4 ml-1" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem>

                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="mr-2"
                                                        onClick={() => openEdit(organ)}
                                                    >
                                                        <Edit className="h-4 w-4 mr-2" />
                                                        Editar
                                                    </Button>
                                                </DropdownMenuItem>
                                                <DropdownMenuItem className="text-red-600">

                                                    <Button
                                                        variant="destructive"
                                                        size="sm"
                                                        onClick={() => openDelete(organ)}
                                                    >
                                                        <Trash2 className="h-4 w-4 mr-2" />
                                                        Eliminar
                                                    </Button>
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>


                {/* Modal de edición */}
                <Dialog open={editOpen} onOpenChange={setEditOpen}>
                    <DialogContent className="bg-white p-6 rounded-md shadow-lg">
                        <DialogHeader>
                            <DialogTitle>Editar Órgano</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleEdit}>
                            <div className="mb-4">
                                <label htmlFor="edit-name" className="block text-sm font-medium text-gray-700">
                                    Nombre
                                </label>
                                <input
                                    type="text"
                                    id="edit-name"
                                    value={editForm.data.name}
                                    onChange={e => editForm.setData('name', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                    required
                                />
                                {editForm.errors.name && (
                                    <div className="text-red-500 text-sm mt-1">{editForm.errors.name}</div>
                                )}
                            </div>
                            <div className="flex justify-end space-x-2">
                                <DialogClose asChild>
                                    <Button type="button" variant="outline">Cancelar</Button>
                                </DialogClose>
                                <Button
                                    type="submit"
                                    disabled={editForm.processing}
                                >
                                    {editForm.processing ? 'Guardando...' : 'Guardar'}
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* Modal de confirmación para eliminar */}
                <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
                    <DialogContent className="bg-white p-6 rounded-md shadow-lg">
                        <DialogHeader>
                            <DialogTitle>Confirmar eliminación</DialogTitle>
                        </DialogHeader>
                        <p className="mb-4">
                            ¿Estás seguro de que deseas eliminar el órgano "{selectedOrgan?.name}"?
                        </p>
                        <div className="flex justify-end space-x-2">
                            <DialogClose asChild>
                                <Button type="button" variant="outline">Cancelar</Button>
                            </DialogClose>
                            <Button
                                variant="destructive"
                                onClick={handleDelete}
                            >
                                Eliminar
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
        </AdminLayout>
    );
}