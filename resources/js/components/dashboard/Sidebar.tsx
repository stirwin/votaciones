// resources/js/components/dashboard/Sidebar.tsx

import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { BoldIcon, HomeIcon, ShieldCheckIcon, UserIcon } from 'lucide-react';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

function Sidebar({ sidebarOpen, setSidebarOpen }: SidebarProps) {
  const { url } = usePage();
  const navigation = [
    {
      name: 'Dashboard',
      href: '/admin',
      icon: HomeIcon,
      current: url.startsWith('/admin') && !url.startsWith('/admin/users') && !url.startsWith('/admin/roles'),
    },
    {
      name: 'Usuarios',
      href: '/admin/users',
      icon: UserIcon,
      current: url.startsWith('/admin/users'),
    },
    {
      name: 'Roles',
      href: '/admin/roles',
      icon: ShieldCheckIcon,
      current: url.startsWith('/admin/roles'),
    },
    {
      name:'Programas',
      href:'/admin/programas',
      icon: BoldIcon,
      current: url.startsWith('/admin/programas')

    }
    
  ];

  return (
    <>
      {/* Sidebar para pantallas grandes */}
      <div className="hidden md:flex md:flex-shrink-0">
        <div className="flex flex-col w-64 bg-white border-r">
          <div className="h-16 flex items-center px-4">
            <span className="text-xl font-semibold">Panel Admin</span>
          </div>
          <nav className="flex-1 px-2 py-4 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                  item.current
                    ? 'bg-gray-200 text-gray-900'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon
                  className={`mr-3 h-6 w-6 ${
                    item.current ? 'text-gray-500' : 'text-gray-400 group-hover:text-gray-500'
                  }`}
                />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Sidebar para pantallas pequeñas */}
      {sidebarOpen && (
        <div className="md:hidden">
          <div
            className="fixed inset-0 flex z-40"
            role="dialog"
            aria-modal="true"
          >
            <div
              className="fixed inset-0 bg-black bg-opacity-25"
              onClick={() => setSidebarOpen(false)}
            ></div>
            <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
              <div className="absolute top-0 right-0 -mr-12 pt-2">
                <button
                  className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none"
                  onClick={() => setSidebarOpen(false)}
                >
                  <svg
                    className="h-6 w-6 text-white"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M6 18L18 6M6 6l12 12"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
              <div className="h-16 flex items-center px-4">
                <span className="text-xl font-semibold">Panel Admin</span>
              </div>
              <nav className="flex-1 px-2 py-4 space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                      item.current
                        ? 'bg-gray-200 text-gray-900'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <item.icon
                      className={`mr-3 h-6 w-6 ${
                        item.current ? 'text-gray-500' : 'text-gray-400 group-hover:text-gray-500'
                      }`}
                    />
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="flex-shrink-0 w-14" aria-hidden="true">
              {/* Espaciador */}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;
