
import AdminLayout from '@/Layouts/AdminLayout'
import { Head } from '@inertiajs/react'
import React from 'react'

function AdminDashboard() {
  return (
    <div>
      <AdminLayout >
      <Head title="Panel de Administración"/>
      <h1 className="text-2xl font-bold mb-4">Bienvenido al Panel de Administración</h1>
       </AdminLayout>
      
    </div>
  )
}

export default AdminDashboard
