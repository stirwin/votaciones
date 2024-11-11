import { Link, usePage } from '@inertiajs/react';
import Dropdown from '@/components/Dropdown';
import { User, LogOut, Settings } from 'lucide-react'; // Importar iconos

interface UserNavProps {
    isMobile?: boolean;
}

export default function UserNav({ isMobile = false }: UserNavProps) {
    const user = usePage().props.auth.user;

    const menuItems = [
        {
            label: 'Perfil',
            href: route('profile.edit'),
            icon: <User className="w-4 h-4 mr-2" />
        },
        {
            label: 'Cerrar Sesión',
            href: route('logout'),
            method: 'post',
            icon: <LogOut className="w-4 h-4 mr-2" />
        }
    ];

    if (isMobile) {
        return (
            <div className="space-y-1">
                {menuItems.map((item, index) => (
                    <Link
                        key={index}
                        href={item.href}
                        method={item.method}
                        as="button"
                        className="flex items-center w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
                    >
                        {item.icon}
                        {item.label}
                    </Link>
                ))}
            </div>
        );
    }

    return (
        <div className="hidden sm:flex sm:items-center">
            <div className="relative">
                <Dropdown>
                    <Dropdown.Trigger>
                        <button
                            type="button"
                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-gray-500 bg-white hover:text-gray-700 focus:outline-none transition ease-in-out duration-150"
                        >
                            <span className="flex items-center">
                                <User className="w-4 h-4 mr-2" />
                                {user.name}
                            </span>
                            <svg
                                className="ml-2 -mr-0.5 h-4 w-4"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </button>
                    </Dropdown.Trigger>

                    <Dropdown.Content>
                        {menuItems.map((item, index) => (
                            <Dropdown.Link
                                key={index}
                                href={item.href}
                                method={item.method}
                                as="button"
                            >
                                <span className="flex items-center">
                                    {item.icon}
                                    {item.label}
                                </span>
                            </Dropdown.Link>
                        ))}
                    </Dropdown.Content>
                </Dropdown>
            </div>
        </div>
    );
}
