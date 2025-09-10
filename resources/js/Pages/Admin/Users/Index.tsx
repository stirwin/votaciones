import React, { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { useForm, router, Head, usePage } from '@inertiajs/react';
import { PageProps } from '@inertiajs/core';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Download, Upload, Filter, UserPlus, Check, X, Loader, Edit, Trash2, Search } from 'lucide-react';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Select, SelectTrigger, SelectContent, SelectItem } from '@/components/ui/select';
import AdminLayout from '@/Layouts/AdminLayout';
import EditUserDialog from '@/components/EditUserDialog';
import DeleteUserDialog from '@/components/DeleteUserDialog';
import { useToast } from '@/hooks/use-toast';

// Types
interface Role {
    id: number;
    name: string;
}

interface User {
    id: number;
    documento: string;
    email: string;
    first_name: string;
    last_name: string;
    role_id: number;
    has_voted: boolean;
    created_at: string;
    updated_at: string;
    role?: {
        id: number;
        name: string;
    };
}

interface FlashMessage {
    toast?: {
        type: 'success' | 'error' | 'info' | 'warning';
        message: string;
    };
}

interface UsersPageProps extends PageProps {
    usuariosData: User[];
    roles: Role[];
    flash?: FlashMessage;
}

type UserFormData = {
    documento: string;
    email: string;
    first_name: string;
    last_name: string;
    password: string;
    password_confirmation: string;
    role_id: string;
    has_voted: boolean;
};

// Component Props
type VotedBadgeProps = {
    hasVoted: boolean;
};

function VotedBadge({ hasVoted }: VotedBadgeProps) {
    return (
        <div
            className={cn(
                "px-2 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1",
                hasVoted ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
            )}
        >
            {hasVoted ? (
                <>
                    <Check className="h-3 w-3" />
                    <span>Votó</span>
                </>
            ) : (
                <>
                    <X className="h-3 w-3" />
                    <span>Pendiente</span>
                </>
            )}
        </div>
    );
}

export default function Index({ usuariosData, roles }: UsersPageProps) {
    const { flash } = usePage<UsersPageProps>().props;
    const { toast } = useToast();

    // useForm para importación de archivo
    const { data, setData, post, processing } = useForm<{ excel_file: File | null }>({
        excel_file: null,
    });

    // useForm para creación y edición de usuario
    const createForm = useForm<UserFormData>({
        documento: '',
        email: '',
        first_name: '',
        last_name: '',
        password: '',
        password_confirmation: '',
        role_id: '',
        has_voted: false,
    });

    const editForm = useForm<UserFormData>({
        documento: '',
        email: '',
        first_name: '',
        last_name: '',
        password: '',
        password_confirmation: '',
        role_id: '',
        has_voted: false,
    });

    const [searchQuery, setSearchQuery] = useState<string>('');
    const [roleFilter, setRoleFilter] = useState<string>('todos');
    const [votedFilter, setVotedFilter] = useState<string>('todos');
    const [filteredUsuarios, setFilteredUsuarios] = useState<User[]>(usuariosData || []);
    const [showImportDialog, setShowImportDialog] = useState<boolean>(false);
    const [showCreate, setShowCreate] = useState<boolean>(false);
    const [showEdit, setShowEdit] = useState<boolean>(false);
    const [showDelete, setShowDelete] = useState<boolean>(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

    useEffect(() => {
        if (flash?.toast) {
            toast({
                // variant: flash.toast.type,
                title: flash.toast.type === 'success' ? 'Éxito!' : 'Error!',
                description: flash.toast.message,
            });
        }
    }, [flash]);

    useEffect(() => {
        let filtered = [...usuariosData];
        if (searchQuery) {
            filtered = filtered.filter(u =>
                (`${u.first_name} ${u.last_name}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
                u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                u.documento.toLowerCase().includes(searchQuery.toLowerCase()))
            );
        }
        if (roleFilter !== 'todos') {
            filtered = filtered.filter(u => String(u.role_id) === roleFilter);
        }
        if (votedFilter !== 'todos') {
            filtered = filtered.filter(u => votedFilter === 'votaron' ? u.has_voted : !u.has_voted);
        }
        setFilteredUsuarios(filtered);
    }, [searchQuery, roleFilter, votedFilter, usuariosData]);

    // Manejador para importar usuarios
    const handleImportUsers = async (e: FormEvent) => {
        e.preventDefault();
        if (!data.excel_file) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Debes seleccionar un archivo",
            });
            return;
        }
        try {
            await post(route('users.import'), {
                forceFormData: true,
                onSuccess: () => {
                    setData('excel_file', null);
                    setShowImportDialog(false);
                    toast({
                        variant: "default",
                        title: "¡Éxito!",
                        description: "Archivo importado correctamente",
                    });
                    router.reload({ only: ['usuariosData', 'flash'] });
                },
                onError: (errors: Record<string, string>) => {
                    toast({
                        variant: "destructive",
                        title: "Error de importación",
                        description: Object.values(errors).join(', '),
                    });
                }
            });
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Error crítico",
                description: "Ocurrió un error inesperado",
            });
        }
    };

    // Manejadores de creación, edición y eliminación
    const handleCreate = (e: FormEvent) => {
        e.preventDefault();
        createForm.post(route('users.store'), {
            onSuccess: () => {
                setShowCreate(false);
                router.reload({ only: ['usuariosData', 'flash'] });
            },
        });
    };

    const handleEdit = (e: FormEvent) => {
        e.preventDefault();
        if (!selectedUser) return;
        
        editForm.put(route('users.update', selectedUser.id), {
            onSuccess: () => {
                setShowEdit(false);
                router.reload({ only: ['usuariosData', 'flash'] });
            },
        });
    };

    const handleDelete = (userId: number) => {
        if (confirm('¿Estás seguro de eliminar este usuario?')) {
            router.delete(route('users.destroy', userId), {
                onSuccess: () => {
                    setShowDelete(false);
                    router.reload({ only: ['usuariosData', 'flash'] });
                },
                preserveScroll: true,
            });
        }
    };

    // Funciones para abrir los modales de edición y eliminación
    const openEditModal = (user: User) => {
        setSelectedUser(user);
        editForm.setData({
            documento: user.documento || '',
            email: user.email || '',
            first_name: user.first_name || '',
            last_name: user.last_name || '',
            role_id: String(user.role_id) || '',
            password: '',
            password_confirmation: '',
            has_voted: user.has_voted || false,
        });
        setShowEdit(true);
    };

    const openDeleteModal = (user: User) => {
        setSelectedUser(user);
        setShowDelete(true);
    };

    return (
        <AdminLayout header={<h2 className="text-xl font-semibold text-gray-800">Usuarios</h2>}>
            <Head title="Usuarios" />
            <div className="space-y-6">
                {/* Encabezado y botones */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <h2 className="text-xl font-bold text-gray-800">Listado de Usuarios</h2>
                    <div className="flex flex-wrap gap-2">
                        <a
                            href={route('users.export')}
                            className="inline-flex items-center px-4 py-2 gap-2 rounded-md border border-green-200 bg-green-50 text-green-700 hover:bg-green-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                        >
                            <Download className="h-4 w-4" />
                            <span className="text-sm font-medium">Exportar</span>
                        </a>
                        <Dialog open={showImportDialog} onOpenChange={setShowImportDialog}>
                            <DialogTrigger asChild>
                                <Button variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                    <Upload className="h-4 w-4 mr-2" />
                                    Importar
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-md p-6 bg-white">
                                <DialogHeader>
                                    <DialogTitle>Importar Usuarios</DialogTitle>
                                    <DialogDescription>Sube un archivo Excel con la lista de usuarios para importar.</DialogDescription>
                                </DialogHeader>
                                <form onSubmit={handleImportUsers} encType="multipart/form-data">
                                    <div className="py-4">
                                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                                            {data.excel_file ? (
                                                <div className="flex flex-col items-center">
                                                    <div className="bg-blue-100 text-blue-700 p-2 rounded-full mb-2">
                                                        <Check className="h-5 w-5" />
                                                    </div>
                                                    <p className="text-sm font-medium">{data.excel_file.name}</p>
                                                    <p className="text-xs text-gray-500 mt-1">{(data.excel_file.size / 1024).toFixed(2)} KB</p>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="mt-2 text-red-600"
                                                        onClick={() => setData('excel_file', null)}
                                                    >
                                                        <Trash2 className="h-4 w-4 mr-1" />
                                                        Eliminar
                                                    </Button>
                                                </div>
                                            ) : (
                                                <>
                                                    <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                                                    <p className="text-sm text-gray-500 mb-2">Arrastra y suelta tu archivo aquí, o</p>
                                                    <label htmlFor="file-upload" className="cursor-pointer block text-center">
                                                        <span className="text-sm font-medium text-blue-600 hover:text-blue-500">
                                                            Selecciona un archivo
                                                        </span>
                                                        <input
                                                            id="file-upload"
                                                            name="excel_file"
                                                            type="file"
                                                            accept=".xlsx,.xls,.csv"
                                                            className="sr-only"
                                                            onChange={(e) => {
                                                                if (e.target.files && e.target.files[0]) {
                                                                    setData('excel_file', e.target.files[0]);
                                                                }
                                                            }}
                                                        />
                                                    </label>
                                                    <p className="text-xs text-gray-500 mt-2">Formatos soportados: XLSX, XLS, CSV</p>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <DialogClose asChild>
                                            <Button variant="outline" type="button">
                                                Cancelar
                                            </Button>
                                        </DialogClose>
                                        <Button type="submit" disabled={processing || !data.excel_file}>
                                            {processing ? (
                                                <Loader className="h-4 w-4 mr-2 animate-spin" />
                                            ) : (
                                                <Upload className="h-4 w-4 mr-2" />
                                            )}
                                            Importar Usuarios
                                        </Button>
                                    </DialogFooter>
                                </form>
                            </DialogContent>
                        </Dialog>
                        <Dialog open={showCreate} onOpenChange={setShowCreate}>
                            <DialogTrigger asChild>
                                <Button variant="outline" className="bg-blue-600 hover:bg-blue-700 text-white">
                                    <UserPlus className="h-4 w-4 mr-2" />
                                    Nuevo Usuario
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-3xl w-full p-6">
                                <DialogHeader>
                                    <DialogTitle>Crear Usuario</DialogTitle>
                                </DialogHeader>
                                <form onSubmit={handleCreate}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="mb-4">
                                            <label htmlFor="documento" className="block text-sm font-medium text-gray-700">Documento</label>
                                            <input
                                                type="text"
                                                id="documento"
                                                value={createForm.data.documento}
                                                onChange={(e) => createForm.setData('documento', e.target.value)}
                                                required
                                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                            />
                                            {createForm.errors.documento && <div className="text-red-500 text-sm mt-1">{createForm.errors.documento}</div>}
                                        </div>
                                        <div className="mb-4">
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                                            <input
                                                type="email"
                                                id="email"
                                                value={createForm.data.email}
                                                onChange={(e) => createForm.setData('email', e.target.value)}
                                                required
                                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                            />
                                            {createForm.errors.email && <div className="text-red-500 text-sm mt-1">{createForm.errors.email}</div>}
                                        </div>
                                        <div className="mb-4">
                                            <label htmlFor="first_name" className="block text-sm font-medium text-gray-700">Nombre</label>
                                            <input
                                                type="text"
                                                id="first_name"
                                                value={createForm.data.first_name}
                                                onChange={(e) => createForm.setData('first_name', e.target.value)}
                                                required
                                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                            />
                                            {createForm.errors.first_name && <div className="text-red-500 text-sm mt-1">{createForm.errors.first_name}</div>}
                                        </div>
                                        <div className="mb-4">
                                            <label htmlFor="last_name" className="block text-sm font-medium text-gray-700">Apellido</label>
                                            <input
                                                type="text"
                                                id="last_name"
                                                value={createForm.data.last_name}
                                                onChange={(e) => createForm.setData('last_name', e.target.value)}
                                                required
                                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                            />
                                            {createForm.errors.last_name && <div className="text-red-500 text-sm mt-1">{createForm.errors.last_name}</div>}
                                        </div>
                                        <div className="mb-4">
                                            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Contraseña</label>
                                            <input
                                                type="password"
                                                id="password"
                                                value={createForm.data.password}
                                                onChange={(e) => createForm.setData('password', e.target.value)}
                                                required
                                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                            />
                                            {createForm.errors.password && <div className="text-red-500 text-sm mt-1">{createForm.errors.password}</div>}
                                        </div>
                                        <div className="mb-4">
                                            <label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-700">Confirmar Contraseña</label>
                                            <input
                                                type="password"
                                                id="password_confirmation"
                                                value={createForm.data.password_confirmation}
                                                onChange={(e) => createForm.setData('password_confirmation', e.target.value)}
                                                required
                                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                            />
                                            {createForm.errors.password_confirmation && <div className="text-red-500 text-sm mt-1">{createForm.errors.password_confirmation}</div>}
                                        </div>
                                        <div className="mb-4">
                                            <label htmlFor="role_id" className="block text-sm font-medium text-gray-700">Rol</label>
                                            <select
                                                id="role_id"
                                                value={createForm.data.role_id}
                                                onChange={(e) => createForm.setData('role_id', e.target.value)}
                                                required
                                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                            >
                                                <option value="">Seleccione un rol</option>
                                                {Object.entries(roles).map(([key, role]) => (
                                                    <option key={key} value={key}>{role.name}</option>
                                                ))}
                                            </select>
                                            {createForm.errors.role_id && <div className="text-red-500 text-sm mt-1">{createForm.errors.role_id}</div>}
                                        </div>
                                    </div>
                                    <div className="flex justify-end space-x-2 mt-4">
                                        <DialogClose asChild>
                                            <Button type="button" variant="outline">Cancelar</Button>
                                        </DialogClose>
                                        <Button type="submit" disabled={createForm.processing}>Guardar</Button>
                                    </div>
                                </form>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>

                {/* Tabla de usuarios */}
                <Card>
                    <CardHeader className="pb-0">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div className="relative w-full md:w-64">
                                <Input
                                    type="search"
                                    placeholder="Buscar usuarios..."
                                    className="pl-9 w-full bg-gray-50 border-gray-200"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <Select value={roleFilter} onValueChange={setRoleFilter}>
                                    <SelectTrigger className="w-[130px]">
                                        <div className="flex items-center gap-2">
                                            <Filter className="h-4 w-4 text-gray-500" />
                                            <span>Rol</span>
                                        </div>
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="todos">Todos</SelectItem>
                                        {Object.entries(roles).map(([key, role]) => (
                                            <SelectItem key={key} value={key}>
                                                {role.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <Select value={votedFilter} onValueChange={setVotedFilter}>
                                    <SelectTrigger className="w-[130px]">
                                        <div className="flex items-center gap-2">
                                            <Filter className="h-4 w-4 text-gray-500" />
                                            <span>Votación</span>
                                        </div>
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="todos">Todos</SelectItem>
                                        <SelectItem value="votaron">Votaron</SelectItem>
                                        <SelectItem value="pendientes">Pendientes</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0 mt-4">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-gray-50 border-b border-gray-200">
                                        <th className="text-left py-3 px-4 font-medium text-gray-500">Documento</th>
                                        <th className="text-left py-3 px-4 font-medium text-gray-500">Nombre</th>
                                        <th className="text-left py-3 px-4 font-medium text-gray-500">Email</th>
                                        <th className="text-left py-3 px-4 font-medium text-gray-500">Rol</th>
                                        <th className="text-left py-3 px-4 font-medium text-gray-500">Estado</th>
                                        <th className="text-right py-3 px-4 font-medium text-gray-500">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredUsuarios.length > 0 ? (
                                        filteredUsuarios.map((usuario, index) => (
                                            <tr key={usuario.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                                                <td className="py-3 px-4 border-b border-gray-100 text-gray-800 font-medium">{usuario.documento}</td>
                                                <td className="py-3 px-4 border-b border-gray-100">{usuario.first_name} {usuario.last_name}</td>
                                                <td className="py-3 px-4 border-b border-gray-100 text-gray-600">{usuario.email}</td>
                                                <td className="py-3 px-4 border-b border-gray-100">
                                                    <span className={cn(
                                                        "px-2 py-1 rounded-full text-xs font-medium",
                                                        usuario.role_id === 1 ? "bg-blue-100 text-blue-700" :
                                                            usuario.role_id === 2 ? "bg-purple-100 text-purple-700" :
                                                                usuario.role_id === 3 ? "bg-orange-100 text-orange-700" : "bg-gray-100 text-gray-700"
                                                    )}>
                                                        {roles[usuario.role_id].name}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-4 border-b border-gray-100">
                                                    <VotedBadge hasVoted={usuario.has_voted} />
                                                </td>
                                                <td className="py-3 px-4 border-b border-gray-100 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button variant="outline" size="sm" className="h-8 px-2" onClick={() => openEditModal(usuario)}>
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="h-8 px-2 text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                                                            onClick={() => openDeleteModal(usuario)}
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={6} className="py-8 text-center text-gray-500">
                                                No se encontraron usuarios con los criterios de búsqueda.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                        <div className="py-4 px-4 border-t border-gray-100 flex justify-between items-center">
                            <div className="text-sm text-gray-500">
                                Mostrando {filteredUsuarios.length} de {usuariosData.length} usuarios
                            </div>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" disabled>Anterior</Button>
                                <Button variant="outline" size="sm" disabled>Siguiente</Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Modal de editar Usuario */}
            {showEdit && selectedUser && (
                <EditUserDialog
                    showEdit={showEdit}
                    setShowEdit={setShowEdit}
                    user={selectedUser}
                    roles={roles}
                    onSubmit={handleEdit}
                />
            )}

            {/* Modal de eliminar Usuario */}
            {showDelete && selectedUser && (
                <DeleteUserDialog
                    showDelete={showDelete}
                    setShowDelete={setShowDelete}
                    user={selectedUser}
                    onDelete={handleDelete}
                />
            )}
        </AdminLayout>
    );
}
