import Dropdown from '@/components/Dropdown';
import { Link, usePage } from '@inertiajs/react';
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LogOutIcon, UserIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageProps } from '@inertiajs/core';

interface ElegantShapeProps {
    className?: string;
    delay?: number;
    width?: number;
    height?: number;
    rotate?: number;
    gradient?: string;
}

function ElegantShape({
    className,
    delay = 0,
    width = 400,
    height = 100,
    rotate = 0,
    gradient = "from-gray-400/[0.15]",
}: ElegantShapeProps) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: -150,
                rotate: rotate - 15,
            }}
            animate={{
                opacity: 1,
                y: 0,
                rotate: rotate,
            }}
            transition={{
                duration: 2.4,
                delay,
                ease: [0.23, 0.86, 0.39, 0.96],
                opacity: { duration: 1.2 },
            }}
            className={cn("absolute", className)}
        >
            <motion.div
                animate={{
                    y: [0, 15, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                }}
                style={{
                    width,
                    height,
                }}
                className="relative"
            >
                <div
                    className={cn(
                        "absolute inset-0 rounded-full",
                        "bg-gradient-to-r to-transparent",
                        gradient,
                        "backdrop-blur-[2px] border-2 border-gray-400/[0.2]",
                        "shadow-[0_8px_32px_0_rgba(0,0,0,0.05)]",
                        "after:absolute after:inset-0 after:rounded-full",
                        "after:bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.05),transparent_70%)]",
                    )}
                />
            </motion.div>
        </motion.div>
    )
}

type UserType = PageProps['auth']['user'] & {
    first_name: string;
    last_name: string;
};

interface User extends UserType {}

interface PagePropsWithAuth extends PageProps {
    auth: {
        user: UserType;
    };
}

interface AuthenticatedLayoutProps {
    header?: React.ReactNode;
    children: React.ReactNode;
}

export default function AuthenticatedLayout({ header, children }: AuthenticatedLayoutProps) {
    const { auth } = usePage<PagePropsWithAuth>().props;
    const { user } = auth;

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-white">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.1] via-transparent to-rose-500/[0.1] blur-3xl" />
            {/* Fondo degradado */}
            <div className="absolute inset-0 overflow-hidden">
                <ElegantShape
                    delay={0.2}
                    width={600}
                    height={140}
                    rotate={12}
                    gradient="from-red-500/[0.2]"
                    className="left-[-10%] md:left-[-5%] top-[15%] md:top-[20%]"
                />

                <ElegantShape
                    delay={0.3}
                    width={500}
                    height={120}
                    rotate={-15}
                    gradient="from-rose-500/[0.2]"
                    className="right-[-5%] md:right-[0%] top-[70%] md:top-[75%]"
                />

                <ElegantShape
                    delay={0.4}
                    width={300}
                    height={80}
                    rotate={-8}
                    gradient="from-cyan-500/[0.2]"
                    className="left-[5%] md:left-[10%] bottom-[5%] md:bottom-[10%]"
                />
            </div>

            <div className="relative z-10 container mx-auto px-4 py-8">
                {/* Header con información del usuario */}
                <div className="bg-white/70 backdrop-blur-sm rounded-xl border border-gray-200/50 shadow-sm p-4 mb-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <img
                                    src="https://tecnologicocomfenalco.edu.co//wp-content/uploads/2024/02/Logo-Tecnologico-Comfenalco.png"
                                    alt="Tecnologico Comfenalco"
                                    width={70}
                                    height={70}
                                    className="rounded-sm"
                                />
                                <div className="absolute -bottom-2 -right-2 bg-blue-500/80 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                    2025
                                </div>
                            </div>
                            <div>
                                <h2 className="text-xl md:text-2xl font-bold text-gray-800 bg-clip-text">
                                    Elecciones Institucionales
                                </h2>
                                <p className="text-sm text-gray-600">Sistema de Votación</p>
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row items-center gap-3">
                            <div className="flex items-center gap-2 bg-white/80 px-4 py-2 rounded-lg border border-gray-200/70 shadow-sm">
                                <div className="bg-blue-100 rounded-full p-1.5">
                                    <UserIcon size={18} className="text-blue-700" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">{user.first_name} {user.last_name}</p>
                                </div>
                            </div>
                            <Button
                                variant="outline"
                                className="bg-white/80 border-gray-200 hover:bg-red-50 hover:text-red-600 transition-all"
                                asChild
                            >
                                <Link href={route('logout')} method="post" as="button">
                                    <LogOutIcon size={16} className="mr-1.5" />
                                    Cerrar Sesión
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Contenido principal */}
                <div className="max-w-4xl mx-auto">
                    {header && (
                        <header className="bg-white/70 backdrop-blur-sm rounded-xl border border-gray-200/50 shadow-sm p-6 mb-8">
                            {header}
                        </header>
                    )}
                    <main>{children}</main>
                </div>
            </div>
        </div>
    );
}
