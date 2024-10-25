import ApplicationLogo from '@/components/ApplicationLogo';
import { Link, usePage } from '@inertiajs/react';
import { ReactNode, useState } from 'react';
import MainNav from '@/components/dashboard/MainNav'; // Importa tus componentes
import { Alerts } from '@/components/Alerts';
import Search from '@/components/dashboard/Search';
import UserNav from '@/components/dashboard/UserNav';
import { Toaster } from 'react-hot-toast';
interface Props {
    header?: ReactNode;
    children?: ReactNode;
}


export default function DashboardLayout({ header, children }: Props) {
    const user = usePage().props.auth.user;

    return (
        <div className="flex-col md:flex">
            <nav className="border-b mb-4">
                <div className="flex h-16 items-center px-4">

                    <Link href="/">
                        <ApplicationLogo className="block h-9 w-auto fill-current text-gray-800" />
                    </Link>
                    <h2 className="font-bold text-xl ml-4">GESTION PDA</h2>
                    <MainNav className="mx-6" />


                    <div className="ml-auto flex items-center space-x-4">
                        alerta
                        <Search />
                        <UserNav />
                    </div>

                </div>
            </nav>

          

            <main className="px-3">{children}</main>
            <Toaster position="top-right" />
        </div>
    );
}
