import React from 'react';
import { Head, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import CreateUserModal from '@/components/admin/modals/usuario/CreateUserModal';
import EditUserModal from '@/components/admin/modals/usuario/EditUserModal';
import DeleteUserModal from '@/components/admin/modals/usuario/DeleteUserModal';

export default function Index({ users, roles, programas }) {
    const { flash } = usePage().props;
  
    return (
      <AdminLayout>
        <Head title="Usuarios" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">Gestión de Usuarios</h1>
            <CreateUserModal roles={roles} />
          </div>
  
          {/* Mostrar notificación de éxito */}
          {flash && flash.success && (
            <div className="mb-4 text-green-600 font-medium">
              {flash.success}
            </div>
          )}
  
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nombre
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Usuario
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Identificación
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Programa
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rol(es)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{user.username}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{user.identificacion || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {user.programas && user.programas.length > 0
                        ? user.programas.map((programa) => programa.nombre).join(', ')
                        : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {user.roles.map((role) => role.name).join(', ') || 'Sin rol'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex space-x-2">
                        <EditUserModal user={user} roles={roles} availableProgramas={programas}/>
                        <DeleteUserModal user={user} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </AdminLayout>
    );
  }
