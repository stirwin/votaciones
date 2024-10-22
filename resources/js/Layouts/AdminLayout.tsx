// resources/js/Layouts/DashboardLayout.tsx

import ApplicationLogo from '@/components/ApplicationLogo';
import { Link, usePage } from '@inertiajs/react';
import React, { ReactNode, useState } from 'react';
 // Importa el nuevo componente Sidebar
import Search from '@/components/dashboard/Search';
import UserNav from '@/components/dashboard/UserNav';
import Sidebar from '@/components/dashboard/Sidebar';

interface Props {
  header?: ReactNode;
  children?: ReactNode;
}

export default function AdminLayout({ header, children }: Props) {
  const { auth } = usePage().props;
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Contenido principal */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Encabezado */}
        <header className="flex items-center justify-between bg-white shadow px-6 py-4">
          <div className="flex items-center">
            {/* Botón para abrir el sidebar en móvil */}
            <button
              className="md:hidden mr-4 focus:outline-none"
              onClick={() => setSidebarOpen(true)}
            >
              {/* Icono de menú */}
              <svg className="h-6 w-6" viewBox="0 0 24 24">
                <path
                  d="M4 6h16M4 12h16M4 18h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <Link href="/">
              <ApplicationLogo className="block h-9 w-auto fill-current text-gray-800" />
            </Link>
            <h2 className="font-bold text-xl ml-4">GESTIÓN PDA</h2>
          </div>
          <div className="flex items-center space-x-4">
            {/* Componentes adicionales */}
            <Search />
            <UserNav />
          </div>
        </header>

        {/* Contenido */}
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}
