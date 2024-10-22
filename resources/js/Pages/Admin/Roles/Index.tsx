// resources/js/Pages/Admin/Roles/Index.tsx

import React from 'react';
import { Head, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import CreateRoleModal from '@/components/admin/modals/roles/CreateRoleModal';
import EditRoleModal from '@/components/admin/modals/roles/EditRoleModal';
import DeleteRoleModal from '@/components/admin/modals/roles/DeleteRoleModal';

export default function Index({ roles, permissions }) {
  const { flash } = usePage().props;

  return (
    <AdminLayout>
      <Head title="Roles" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Gestión de Roles</h1>
          <CreateRoleModal permissions={permissions} />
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
                  Permisos
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {roles.map((role) => (
                <tr key={role.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{role.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {role.permissions.map((p) => p.name).join(', ')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <EditRoleModal role={role} permissions={permissions} />
                      <DeleteRoleModal role={role} />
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
