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

export default function CreateUserModal({ roles }) {
  const [open, setOpen] = useState(false);
  const { data, setData, post, processing, errors, reset } = useForm({
    name: '',
    email: '',
    username: '',
    identificacion: '',
    programa: '',
    password: '',
    password_confirmation: '',
    roles: [],
  });

  const submit = (e) => {
    e.preventDefault();
    post(route('users.store'), {
      onSuccess: () => {
        reset();
        setOpen(false);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="btn btn-primary">Crear Usuario</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Crear Nuevo Usuario</DialogTitle>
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
            <label className="block text-sm font-medium text-gray-700">Contraseña</label>
            <input
              type="password"
              value={data.password}
              onChange={(e) => setData('password', e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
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
              {processing ? 'Creando...' : 'Crear Usuario'}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
