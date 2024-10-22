// resources/js/Components/Modals/CreateRoleModal.tsx

import React, { useState } from 'react';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { useForm } from '@inertiajs/react';

export default function CreateRoleModal({ permissions }) {
  const [open, setOpen] = useState(false);
  const { data, setData, post, processing, errors, reset } = useForm({
    name: '',
    permissions: [],
  });

  const submit = (e) => {
    e.preventDefault();
    post(route('roles.store'), {
      onSuccess: () => {
        reset();
        setOpen(false);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="btn btn-primary">Crear Rol</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Crear Nuevo Rol</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Nombre del Rol</label>
            <input
              type="text"
              value={data.name}
              onChange={(e) => setData('name', e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            />
            {errors.name && <div className="text-red-600 text-sm mt-1">{errors.name}</div>}
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Permisos</label>
            <div className="mt-1">
              {permissions.map((permission) => (
                <div key={permission.id}>
                  <label className="inline-flex items-center">
                    <input
                      type="checkbox"
                      value={permission.name}
                      checked={data.permissions.includes(permission.name)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setData('permissions', [...data.permissions, permission.name]);
                        } else {
                          setData('permissions', data.permissions.filter((p) => p !== permission.name));
                        }
                      }}
                      className="form-checkbox"
                    />
                    <span className="ml-2">{permission.name}</span>
                  </label>
                </div>
              ))}
            </div>
          </div>
          {errors.permissions && <div className="text-red-600 text-sm mt-1">{errors.permissions}</div>}
          <DialogFooter>
            <button
              type="submit"
              disabled={processing}
              className="btn btn-primary"
            >
              {processing ? 'Creando...' : 'Crear Rol'}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
