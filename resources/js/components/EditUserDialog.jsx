import React, { useEffect } from 'react';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useForm } from '@inertiajs/inertia-react';

function EditUserDialog({ showEdit, setShowEdit, user, roles, onSubmit }) {
  // Inicializamos el formulario con los datos del usuario (sin contraseña)
  const editForm = useForm({
    documento: user.documento || '',
    email: user.email || '',
    first_name: user.first_name || '',
    last_name: user.last_name || '',
    role_id: user.role_id || '',
    password: '',
    password_confirmation: '',
  });

  // Actualiza el formulario si el usuario cambia
  useEffect(() => {
    editForm.setData({
      documento: user.documento || '',
      email: user.email || '',
      first_name: user.first_name || '',
      last_name: user.last_name || '',
      role_id: user.role_id || '',
      password: '',
      password_confirmation: '',
    });
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Cambiamos de patch a put para que coincida con el método de actualización esperado
    editForm.put(route('users.update', user.id), {
      onSuccess: () => {
        setShowEdit(false);
        if (onSubmit) onSubmit(); // Callback para refrescar la data en el componente padre
      },
      onError: (errors) => console.log(errors),
    });
  };

  return (
    <Dialog open={showEdit} onOpenChange={setShowEdit}>
      <DialogContent className="max-w-4xl w-full bg-white p-6 rounded-md shadow-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-800">Editar Usuario</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Columna 1 */}
            <div className="space-y-4">
              <div>
                <label htmlFor="edit-documento" className="block text-sm font-medium text-gray-700">Documento</label>
                <Input
                  id="edit-documento"
                  type="text"
                  value={editForm.data.documento}
                  onChange={(e) => editForm.setData('documento', e.target.value)}
                  required
                />
                {editForm.errors.documento && <div className="text-red-500 text-sm mt-1">{editForm.errors.documento}</div>}
              </div>
              <div>
                <label htmlFor="edit-email" className="block text-sm font-medium text-gray-700">Email</label>
                <Input
                  id="edit-email"
                  type="email"
                  value={editForm.data.email}
                  onChange={(e) => editForm.setData('email', e.target.value)}
                  required
                />
                {editForm.errors.email && <div className="text-red-500 text-sm mt-1">{editForm.errors.email}</div>}
              </div>
              <div>
                <label htmlFor="edit-password" className="block text-sm font-medium text-gray-700">Contraseña</label>
                <input
                  id="edit-password"
                  type="text"
                  value={editForm.data.password || ''}
                  onChange={(e) => editForm.setData('password', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
                {editForm.errors.password && (
                  <div className="text-red-500 text-sm mt-1">{editForm.errors.password}</div>
                )}
              </div>
              <div>
                <label htmlFor="edit-password_confirmation" className="block text-sm font-medium text-gray-700">Confirmar Contraseña</label>
                <input
                  id="edit-password_confirmation"
                  type="text"
                  value={editForm.data.password_confirmation || ''}
                  onChange={(e) => editForm.setData('password_confirmation', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
                {editForm.errors.password_confirmation && (
                  <div className="text-red-500 text-sm mt-1">{editForm.errors.password_confirmation}</div>
                )}
              </div>
            </div>
            {/* Columna 2 */}
            <div className="space-y-4">
              <div>
                <label htmlFor="edit-first_name" className="block text-sm font-medium text-gray-700">Nombre</label>
                <Input
                  id="edit-first_name"
                  type="text"
                  value={editForm.data.first_name}
                  onChange={(e) => editForm.setData('first_name', e.target.value)}
                  required
                />
                {editForm.errors.first_name && <div className="text-red-500 text-sm mt-1">{editForm.errors.first_name}</div>}
              </div>
              <div>
                <label htmlFor="edit-last_name" className="block text-sm font-medium text-gray-700">Apellido</label>
                <Input
                  id="edit-last_name"
                  type="text"
                  value={editForm.data.last_name}
                  onChange={(e) => editForm.setData('last_name', e.target.value)}
                  required
                />
                {editForm.errors.last_name && <div className="text-red-500 text-sm mt-1">{editForm.errors.last_name}</div>}
              </div>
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
                  {Object.keys(roles).map(key => (
                    <option key={key} value={key}>{roles[key].name}</option>
                  ))}
                </select>
                {editForm.errors.role_id && (
                  <div className="text-red-500 text-sm mt-1">{editForm.errors.role_id}</div>
                )}
              </div>
            </div>
          </div>
          <div className="flex justify-end space-x-2 mt-6">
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
  );
}

export default EditUserDialog;
