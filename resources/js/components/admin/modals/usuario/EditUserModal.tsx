import React, { useState } from 'react';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';   
import { useForm } from '@inertiajs/react';

export default function EditUserModal({ user, roles }) {
  const [open, setOpen] = useState(false);
  const { data, setData, put, processing, errors } = useForm({
    name: user.name,
    email: user.email,
    username: user.username,
    identificacion: user.identificacion || '',
    programa: user.programa || '',
    password: '',
    password_confirmation: '',
    roles: user.roles.map((r) => r.name),
  });

  const submit = (e) => {
    e.preventDefault();
    put(route('users.update', user.id), {
      onSuccess: () => {
        setOpen(false);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="btn btn-warning">Editar</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Editar Usuario</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit}>
          {/* Nombre */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Nombre</label>
            <input
              type="text"
              value={data.name}
              onChange={(e) => setData('name', e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            />
            {errors.name && <div className="text-red-600 text-sm mt-1">{errors.name}</div>}
          </div>
          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              value={data.email}
              onChange={(e) => setData('email', e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            />
            {errors.email && <div className="text-red-600 text-sm mt-1">{errors.email}</div>}
          </div>
          {/* Username */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Nombre de Usuario</label>
            <input
              type="text"
              value={data.username}
              onChange={(e) => setData('username', e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            />
            {errors.username && <div className="text-red-600 text-sm mt-1">{errors.username}</div>}
          </div>
          {/* Identificación */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Identificación</label>
            <input
              type="text"
              value={data.identificacion}
              onChange={(e) => setData('identificacion', e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            />
            {errors.identificacion && <div className="text-red-600 text-sm mt-1">{errors.identificacion}</div>}
          </div>
          {/* Programa */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Programa</label>
            <input
              type="text"
              value={data.programa}
              onChange={(e) => setData('programa', e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            />
            {errors.programa && <div className="text-red-600 text-sm mt-1">{errors.programa}</div>}
          </div>
          {/* Contraseña */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Contraseña (opcional)</label>
            <input
              type="password"
              value={data.password}
              onChange={(e) => setData('password', e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
              placeholder="Dejar en blanco para mantener la misma"
            />
            {errors.password && <div className="text-red-600 text-sm mt-1">{errors.password}</div>}
          </div>
          {/* Confirmar Contraseña */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Confirmar Contraseña</label>
            <input
              type="password"
              value={data.password_confirmation}
              onChange={(e) => setData('password_confirmation', e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            />
            {errors.password_confirmation && (
              <div className="text-red-600 text-sm mt-1">{errors.password_confirmation}</div>
            )}
          </div>
          {/* Roles */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Roles</label>
            <div className="mt-1">
              {roles.map((role) => (
                <div key={role.id}>
                  <label className="inline-flex items-center">
                    <input
                      type="checkbox"
                      value={role.name}
                      checked={data.roles.includes(role.name)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setData('roles', [...data.roles, role.name]);
                        } else {
                          setData('roles', data.roles.filter((r) => r !== role.name));
                        }
                      }}
                      className="form-checkbox"
                    />
                    <span className="ml-2">{role.name}</span>
                  </label>
                </div>
              ))}
            </div>
          </div>
          {errors.roles && <div className="text-red-600 text-sm mt-1">{errors.roles}</div>}
          <DialogFooter>
            <button
              type="submit"
              disabled={processing}
              className="btn btn-primary"
            >
              {processing ? 'Actualizando...' : 'Actualizar Usuario'}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
