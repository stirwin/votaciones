import InputError from "@/components/InputError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import GuestLayout from "@/Layouts/GuestLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import { ChangeEvent, FormEvent } from "react";
import { LockIcon, UserIcon } from "lucide-react";
import { motion } from "framer-motion";

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

interface LoginFormData {
    documento: string;
    password: string;
    remember: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const { data, setData, post, processing, errors, reset } = useForm<LoginFormData>({
        documento: "",
        password: "",
        remember: false,
    });

    // Validar documento (solo números)
    const handleDocumentChange = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\D/g, ''); // Elimina todo lo que no sea dígito
        setData("documento", value);
    };

    // Validar contraseña (solo letras y números)
    const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/[^A-Za-z0-9]/g, ''); // Elimina caracteres especiales
        setData("password", value);
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(route("login"), {
            onFinish: () => reset("password"),
        });
    };

    return (
        <GuestLayout>
            <Head title="Log in" />

            {status && (
                <div className="mb-4 text-sm font-medium text-green-600">
                    {status}
                </div>
            )}

            <form
                onSubmit={submit}
                className="bg-white/30 backdrop-blur-sm p-5 rounded-lg border border-gray-200/50 shadow-sm"
            >
                <div className="space-y-3">
                    {/* Campo Documento */}
                    <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            <UserIcon size={18} />
                        </div>
                        <Input
                            id="documento"
                            type="text"
                            inputMode="numeric" // Teclado numérico en dispositivos móviles
                            pattern="\d*"       // Validación HTML5
                            placeholder="Ingrese su documento"
                            className="pl-10 bg-white/60 border-gray-200 focus:border-gray-300 focus:ring-gray-300"
                            value={data.documento}
                            onChange={handleDocumentChange}
                            maxLength={15}       // Longitud máxima sugerida
                            required
                        />
                        <InputError message={errors.documento} />
                    </div>

                    {/* Campo Contraseña */}
                    <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            <LockIcon size={18} />
                        </div>
                        <Input
                            id="password"
                            type="password"
                            placeholder="Ingrese su contraseña"
                            className="pl-10 bg-white/60 border-gray-200 focus:border-gray-300 focus:ring-gray-300"
                            value={data.password}
                            onChange={handlePasswordChange}
                            minLength={8}        // Longitud mínima recomendada
                            pattern="[A-Za-z0-9]+" // Validación HTML5
                            title="Solo letras y números permitidos"
                            required
                        />
                        <InputError message={errors.password} />
                    </div>

                    <Button 
                        type="submit" 
                        disabled={processing}
                        className="w-full bg-gradient-to-r from-blue-100 to-red-100 hover:from-blue-500/80
                        hover:to-red-400/80 text-gray-700 hover:text-white font-medium py-2 rounded-md 
                        transition-all duration-500 mt-2"
                    >
                        Iniciar Sesión
                    </Button>
                </div>
            </form>
        </GuestLayout>
    );
}