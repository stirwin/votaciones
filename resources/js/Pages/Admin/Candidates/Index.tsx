import React, { useState, ChangeEvent, FormEvent } from 'react';
import { usePage, router, useForm, Head } from '@inertiajs/react';
import { PageProps } from '@inertiajs/core';
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import AdminLayout from '@/Layouts/AdminLayout';
import { Edit, Plus, Trash2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

// Define interfaces
interface Organ {
    id: number;
    name: string;
    // Add other organ properties as needed
}

interface Role {
    id: number;
    name: string;
    // Add other role properties as needed
}

interface Candidate {
    id: number;
    first_name: string;
    last_name: string;
    photo?: string;
    program?: string;
    lema?: string;
    organ_id: number;
    organ: Organ;
    role_id: number;
    role: Role;
    // Add other candidate properties as needed
}

interface CandidatesPageProps extends PageProps {
    candidates: Candidate[];
    organs: Organ[];
    roles: Role[];
    flash?: {
        message?: string;
        type?: 'success' | 'error' | 'warning' | 'info';
    };
}

type CandidateFormData = {
    first_name: string;
    last_name: string;
    photo: File | string | null;
    program: string;
    lema: string;
    organ_id: string;
    role_id: string;
};

export default function CandidatesIndex({ candidates, organs, roles }: CandidatesPageProps) {
    const { flash = {} } = usePage<CandidatesPageProps>().props;

    // Estados para controlar los diálogos
    const [createOpen, setCreateOpen] = useState<boolean>(false);
    const [editOpen, setEditOpen] = useState<boolean>(false);
    const [deleteOpen, setDeleteOpen] = useState<boolean>(false);
    const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

    // Formularios para crear y editar
    const createForm = useForm<CandidateFormData>({
        first_name: '',
        last_name: '',
        photo: null,
        program: '',
        lema: '',
        organ_id: '',
        role_id: '',
    });

    const editForm = useForm<CandidateFormData>({
        first_name: '',
        last_name: '',
        photo: null,
        program: '',
        lema: '',
        organ_id: '',
        role_id: '',
    });

    const openDelete = (candidate: Candidate) => {
        setSelectedCandidate(candidate);
        setDeleteOpen(true);
    };

    // Función para refrescar la lista tras la acción
    const refresh = () => router.reload({ only: ['candidates', 'flash'] });

    const handleCreate = (e: FormEvent) => {
        e.preventDefault();
        createForm.post(route('candidates.store'), {
            onSuccess: () => {
                setCreateOpen(false);
                createForm.reset();
            },
        });
    };

    const handleEdit = (e: FormEvent) => {
        e.preventDefault();

        if (!selectedCandidate) return;

        const formData = new FormData();
        formData.append('_method', 'PUT');
        formData.append('first_name', editForm.data.first_name);
        formData.append('last_name', editForm.data.last_name);
        formData.append('organ_id', editForm.data.organ_id);
        formData.append('role_id', editForm.data.role_id);
        formData.append('program', editForm.data.program || '');
        formData.append('lema', editForm.data.lema || '');

        if (editForm.data.photo instanceof File) {
            formData.append('photo', editForm.data.photo);
        }

        router.post(
            route('candidates.update', selectedCandidate.id),
            formData,
            {
                forceFormData: true,
                onSuccess: () => {
                    setEditOpen(false);
                },
                onError: (errors: Record<string, string>) => {
                    console.log('Errores:', errors);
                },
            }
        );
    };

    const openEdit = (candidate: Candidate) => {
        setSelectedCandidate(candidate);
        editForm.setData({
            first_name: candidate.first_name,
            last_name: candidate.last_name,
            organ_id: candidate.organ_id.toString(),
            role_id: candidate.role_id.toString(),
            program: candidate.program || '',
            lema: candidate.lema || '',
            photo: candidate.photo || null,
        });
        setEditOpen(true);
    };

    const handleDelete = () => {
        if (!selectedCandidate) return;
        
        router.delete(route('candidates.destroy', selectedCandidate.id), {
            onSuccess: () => {
                setDeleteOpen(false);
            },
        });
    };

    const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>, form: typeof createForm | typeof editForm) => {
        if (e.target.files && e.target.files[0]) {
            form.setData('photo', e.target.files[0]);
        }
    };

    return (
        <AdminLayout>
            <Head title="Candidatos" />
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gray-800">Lista de Candidatos</h2>
                    {/* Botón para crear candidato */}
                    <Dialog open={createOpen} onOpenChange={setCreateOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-blue-600 hover:bg-blue-700">
                                <Plus className="h-4 w-4 mr-2" />
                                Nuevo Candidato
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-white p-6 rounded-md shadow-lg">
                            <DialogHeader>
                                <DialogTitle>Crear Candidato</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleCreate}>
                                <div className="mb-4">
                                    <label htmlFor="first_name" className="block text-sm font-medium text-gray-700">
                                        Nombre
                                    </label>
                                    <input
                                        type="text"
                                        id="first_name"
                                        value={createForm.data.first_name}
                                        onChange={(e) => createForm.setData('first_name', e.target.value)}
                                        required
                                        className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                    />
                                    {createForm.errors.first_name && (
                                        <div className="text-red-500 text-sm mt-1">{createForm.errors.first_name}</div>
                                    )}
                                </div>
                                <div className="mb-4">
                                    <label htmlFor="last_name" className="block text-sm font-medium text-gray-700">
                                        Apellido
                                    </label>
                                    <input
                                        type="text"
                                        id="last_name"
                                        value={createForm.data.last_name}
                                        onChange={(e) => createForm.setData('last_name', e.target.value)}
                                        required
                                        className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                    />
                                    {createForm.errors.last_name && (
                                        <div className="text-red-500 text-sm mt-1">{createForm.errors.last_name}</div>
                                    )}
                                </div>
                                <div className="mb-4">
                                    <label htmlFor="photo" className="block text-sm font-medium text-gray-700">
                                        Foto (opcional)
                                    </label>
                                    <input
                                        type="file"
                                        id="photo"
                                        name="photo"
                                        onChange={(e) => handlePhotoChange(e, createForm)}
                                        className="block w-full border border-gray-300 rounded-md p-2"
                                    />
                                    {createForm.errors.photo && (
                                        <div className="text-red-500 text-sm mt-1">{createForm.errors.photo}</div>
                                    )}
                                </div>
                                <div className="mb-4">
                                    <label htmlFor="program" className="block text-sm font-medium text-gray-700">
                                        Programa
                                    </label>
                                    <input
                                        type="text"
                                        id="program"
                                        value={createForm.data.program}
                                        onChange={(e) => createForm.setData('program', e.target.value)}
                                        className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                    />
                                    {createForm.errors.program && (
                                        <div className="text-red-500 text-sm mt-1">{createForm.errors.program}</div>
                                    )}
                                </div>
                                <div className="mb-4">
                                    <label htmlFor="lema" className="block text-sm font-medium text-gray-700">
                                        Lema
                                    </label>
                                    <input
                                        type="text"
                                        id="lema"
                                        value={createForm.data.lema}
                                        onChange={(e) => createForm.setData('lema', e.target.value)}
                                        className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                    />
                                    {createForm.errors.lema && (
                                        <div className="text-red-500 text-sm mt-1">{createForm.errors.lema}</div>
                                    )}
                                </div>
                                <div className="mb-4">
                                    <label htmlFor="organ_id" className="block text-sm font-medium text-gray-700">
                                        Órgano
                                    </label>
                                    <select
                                        id="organ_id"
                                        value={createForm.data.organ_id}
                                        onChange={(e) => createForm.setData('organ_id', e.target.value)}
                                        required
                                        className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                    >
                                        <option value="">Seleccione un órgano</option>
                                        {organs.map((organ) => (
                                            <option key={organ.id} value={organ.id}>{organ.name}</option>
                                        ))}
                                    </select>
                                    {createForm.errors.organ_id && (
                                        <div className="text-red-500 text-sm mt-1">{createForm.errors.organ_id}</div>
                                    )}
                                </div>
                                <div className="mb-4">
                                    <label htmlFor="role_id" className="block text-sm font-medium text-gray-700">
                                        Rol
                                    </label>
                                    <select
                                        id="role_id"
                                        value={createForm.data.role_id}
                                        onChange={(e) => createForm.setData('role_id', e.target.value)}
                                        required
                                        className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                    >
                                        <option value="">Seleccione un rol</option>
                                        {roles.map((role) => (
                                            <option key={role.id} value={role.id}>{role.name}</option>
                                        ))}
                                    </select>
                                    {createForm.errors.role_id && (
                                        <div className="text-red-500 text-sm mt-1">{createForm.errors.role_id}</div>
                                    )}
                                </div>
                                <div className="flex justify-end space-x-2">
                                    <DialogClose asChild>
                                        <Button type="button" variant="outline">Cancelar</Button>
                                    </DialogClose>
                                    <Button type="submit" disabled={createForm.processing}>
                                        {createForm.processing ? 'Guardando...' : 'Guardar'}
                                    </Button>
                                </div>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                <Card>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-gray-50 border-b border-gray-200">
                                        <th className="text-left py-3 px-4 font-medium text-gray-500">Nombre</th>
                                        <th className="text-left py-3 px-4 font-medium text-gray-500">Programa</th>
                                        <th className="text-left py-3 px-4 font-medium text-gray-500">Consejo</th>
                                        <th className="text-left py-3 px-4 font-medium text-gray-500">Rol</th>
                                        <th className="text-right py-3 px-4 font-medium text-gray-500">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {candidates.map((candidate, index) => (
                                        <tr key={candidate.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                                            <td className="py-3 px-4 border-b border-gray-100">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-medium">
                                                        {candidate.first_name.charAt(0)}
                                                    </div>
                                                    <span className="font-medium text-gray-800">{candidate.first_name} {candidate.last_name}</span>
                                                </div>
                                            </td>
                                            <td className="py-3 px-4 border-b border-gray-100 text-gray-600">{candidate.program}</td>
                                            <td className="py-3 px-4 border-b border-gray-100 text-gray-600">{candidate.organ.name}</td>
                                            <td className="py-3 px-4 border-b border-gray-100">
                                                <div className="px-2 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1
                    bg-green-100 text-green-700">
                                                    <span className="h-2 w-2 rounded-full bg-green-500"></span>
                                                    <span>{candidate.role.name}</span>

                                                </div>
                                            </td>
                                            <td className="py-3 px-4 border-b border-gray-100 text-right">
                                                <div className="flex justify-end gap-2">

                                                    <Button variant="outline" size="sm" className="h-8 px-2" onClick={() => openEdit(candidate)}>
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="h-8 px-2 text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                                                        onClick={() => openDelete(candidate)}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>


            </div>

            {/* Modal de edición */}
            <Dialog open={editOpen} onOpenChange={setEditOpen}>
                <DialogContent className="bg-white p-6 rounded-md shadow-lg max-w-4xl w-full">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-gray-800">Editar Candidato</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleEdit} encType="multipart/form-data" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Nombre */}
                        <div>
                            <label htmlFor="edit-first_name" className="block text-sm font-medium text-gray-700">Nombre</label>
                            <input
                                type="text"
                                id="edit-first_name"
                                value={editForm.data.first_name}
                                onChange={(e) => editForm.setData('first_name', e.target.value)}
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                            />
                            {editForm.errors.first_name && (
                                <div className="text-red-500 text-sm mt-1">{editForm.errors.first_name}</div>
                            )}
                        </div>
                        {/* Apellido */}
                        <div>
                            <label htmlFor="edit-last_name" className="block text-sm font-medium text-gray-700">Apellido</label>
                            <input
                                type="text"
                                id="edit-last_name"
                                value={editForm.data.last_name}
                                onChange={(e) => editForm.setData('last_name', e.target.value)}
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                            />
                            {editForm.errors.last_name && (
                                <div className="text-red-500 text-sm mt-1">{editForm.errors.last_name}</div>
                            )}
                        </div>
                        {/* Foto (opcional) */}
                        <div className="md:col-span-2 flex flex-col items-center">
                            <label htmlFor="edit-photo" className="block text-sm font-medium text-gray-700">Foto (opcional)</label>
                            <div className="flex items-center justify-center h-32 w-32 rounded-full overflow-hidden border-4 border-white shadow-md mb-4">
                                <img
                                    src={editForm.data.photo ? `/storage/${editForm.data.photo}` : "/placeholder.svg"}
                                    alt="Foto del candidato"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <input
                                type="file"
                                id="edit-photo"
                                onChange={(e) => handlePhotoChange(e, editForm)}
                                className="block w-full border border-gray-300 rounded-md p-2"
                            />
                            {editForm.errors.photo && (
                                <div className="text-red-500 text-sm mt-1">{editForm.errors.photo}</div>
                            )}
                        </div>
                        {/* Programa */}
                        <div>
                            <label htmlFor="edit-program" className="block text-sm font-medium text-gray-700">Programa</label>
                            <input
                                type="text"
                                id="edit-program"
                                value={editForm.data.program || ""}
                                onChange={(e) => editForm.setData('program', e.target.value)}
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                            />
                            {editForm.errors.program && (
                                <div className="text-red-500 text-sm mt-1">{editForm.errors.program}</div>
                            )}
                        </div>
                        {/* Lema */}
                        <div>
                            <label htmlFor="edit-lema" className="block text-sm font-medium text-gray-700">Lema</label>
                            <input
                                type="text"
                                id="edit-lema"
                                value={editForm.data.lema || ""}
                                onChange={(e) => editForm.setData('lema', e.target.value)}
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                            />
                            {editForm.errors.lema && (
                                <div className="text-red-500 text-sm mt-1">{editForm.errors.lema}</div>
                            )}
                        </div>
                        {/* Órgano */}
                        <div>
                            <label htmlFor="edit-organ_id" className="block text-sm font-medium text-gray-700">Órgano</label>
                            <select
                                id="edit-organ_id"
                                value={editForm.data.organ_id}
                                onChange={(e) => editForm.setData('organ_id', e.target.value)}
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                            >
                                <option value="">Seleccione un órgano</option>
                                {organs.map((organ) => (
                                    <option key={organ.id} value={organ.id}>{organ.name}</option>
                                ))}
                            </select>
                            {editForm.errors.organ_id && (
                                <div className="text-red-500 text-sm mt-1">{editForm.errors.organ_id}</div>
                            )}
                        </div>
                        {/* Rol */}
                        <div>
                            <label htmlFor="edit-role_id" className="block text-sm font-medium text-gray-700">Rol</label>
                            <select
                                id="edit-role_id"
                                value={editForm.data.role_id}
                                onChange={(e) => editForm.setData('role_id', e.target.value)}
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                            >
                                <option value="">Seleccione un rol</option>
                                {roles.map((role) => (
                                    <option key={role.id} value={role.id}>{role.name}</option>
                                ))}
                            </select>
                            {editForm.errors.role_id && (
                                <div className="text-red-500 text-sm mt-1">{editForm.errors.role_id}</div>
                            )}
                        </div>
                        <div className="flex justify-center space-x-2 md:col-span-2">
                            <DialogClose asChild>
                                <Button type="button" variant="outline">Cancelar</Button>
                            </DialogClose>
                            <Button type="submit" disabled={editForm.processing}>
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
                        ¿Estás seguro de que deseas eliminar al candidato{" "}
                        <strong>
                            {selectedCandidate?.first_name} {selectedCandidate?.last_name}
                        </strong>
                        ?
                    </p>
                    <div className="flex justify-end space-x-2">
                        <DialogClose asChild>
                            <Button type="button" variant="outline">Cancelar</Button>
                        </DialogClose>
                        <Button variant="destructive" onClick={handleDelete}>
                            Eliminar
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

        </AdminLayout>
    );
}
