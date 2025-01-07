// resources/js/Layouts/DashboardLayout.tsx

import ApplicationLogo from '@/components/ApplicationLogo';
import { Link, usePage } from '@inertiajs/react';
import { ReactNode, useState } from 'react';
import MainNav from '@/components/dashboard/MainNav';
import UserNav from '@/components/dashboard/UserNav';
import { Toaster } from 'react-hot-toast';
import Alerts from '@/components/Alerts';
import { Menu, X } from 'lucide-react';

interface Props {
    header?: ReactNode;
    children?: ReactNode;
}

export default function DashboardLayout({ header, children }: Props) {
    const { user, roles } = usePage().props.auth;
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const isAdmin = roles?.includes('admin');

    //console.log("informacion del roles: ",roles);
    return (
        <div className="flex-col md:flex">
            <nav className="border-b mb-4">
                <div className="flex h-16 items-center px-4">
                    <Link href="/">
                        <ApplicationLogo className="block h-9 w-auto fill-current text-gray-800" />
                    </Link>
                    <h2 className="font-bold text-xl ml-4">TECNOPRO</h2>

                    {/* Navegación principal - visible en desktop, oculta en móvil */}
                    <div className="hidden md:flex">
                        <MainNav className="mx-6" />
                    </div>

                    {/* Contenedor de elementos de la derecha */}
                    <div className="ml-auto flex items-center space-x-4">
                        {isAdmin && (
                            <Link
                                href={route('admin.dashboard')}
                                className="bg-primary text-primary-foreground inline-flex items-center px-4 py-2 border rounded-md  transition-all duration-300"
                            >
                                Panel Admin
                            </Link>
                        )}

                        <Alerts />
                        <UserNav />

                        {/* Botón de menú móvil */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#C6C7F8]"
                        >
                            <span className="sr-only">Abrir menú</span>
                            {isMenuOpen ? (
                                <X className="block h-6 w-6" />
                            ) : (
                                <Menu className="block h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Menú móvil */}
                {isMenuOpen && (
                    <div className="md:hidden px-2 pt-2 pb-3 border-t">
                        <MainNav className="flex flex-col space-y-2" />
                        {isAdmin && (
                            <Link
                                href={route('admin.dashboard')}
                                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
                            >
                                Panel Admin
                            </Link>
                        )}
                    </div>
                )}
            </nav>

            <main className="px-3">{children}</main>
            <Toaster position="top-right" />
        </div>
    );
}
