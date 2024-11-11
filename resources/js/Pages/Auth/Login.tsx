import Checkbox from '@/components/Checkbox';
import InputError from '@/components/InputError';
import InputLabel from '@/components/InputLabel';
import PrimaryButton from '@/components/PrimaryButton';
import TextInput from '@/components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { LockKeyhole, User } from 'lucide-react';

export default function Login({
    status,
    canResetPassword,
}: {
    status?: string;
    canResetPassword: boolean;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        username: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Iniciar Sesión | TECNOPRO" />

            <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="w-full max-w-md">
                    <div className="bg-white px-8 py-10 rounded-lg shadow-lg">
                        {/* Logo y Título */}
                        <div className="text-center mb-8">
                            <div className="flex justify-center mb-4">
                                <div className="w-16 h-16 bg-gradient-to-r from-[#FCB3AD] to-[#C6C7F8] rounded-lg flex items-center justify-center">
                                    <span className="text-2xl font-bold text-white">TP</span>
                                </div>
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">TECNOPRO</h1>
                            <p className="text-sm text-gray-600">
                                Sistema de Gestión del Ciclo PHVA
                            </p>
                        </div>

                        {status && (
                            <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-md">
                                <p className="text-sm text-green-600">{status}</p>
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-6">
                            <div className="space-y-2">
                                <InputLabel htmlFor="username" value="Usuario" />
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <TextInput
                                        id="username"
                                        type="text"
                                        name="username"
                                        value={data.username}
                                        className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#C6C7F8] focus:ring focus:ring-[#C6C7F8] focus:ring-opacity-50"
                                        autoComplete="username"
                                        isFocused={true}
                                        onChange={(e) => setData('username', e.target.value)}
                                    />
                                </div>
                                <InputError message={errors.username} className="mt-1" />
                            </div>

                            <div className="space-y-2">
                                <InputLabel htmlFor="password" value="Contraseña" />
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <LockKeyhole className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <TextInput
                                        id="password"
                                        type="password"
                                        name="password"
                                        value={data.password}
                                        className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#C6C7F8] focus:ring focus:ring-[#C6C7F8] focus:ring-opacity-50"
                                        autoComplete="current-password"
                                        onChange={(e) => setData('password', e.target.value)}
                                    />
                                </div>
                                <InputError message={errors.password} className="mt-1" />
                            </div>

                            <div className="flex items-center justify-between">
                                <label className="flex items-center">
                                    <Checkbox
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="rounded border-gray-300 text-[#C6C7F8] shadow-sm focus:border-[#C6C7F8] focus:ring focus:ring-[#C6C7F8] focus:ring-opacity-50"
                                    />
                                    <span className="ml-2 text-sm text-gray-600">
                                        Recordar sesión
                                    </span>
                                </label>

                                {canResetPassword && (
                                    <Link
                                        href={route('password.request')}
                                        className="text-sm text-[#C6C7F8] hover:text-[#FCB3AD] transition-colors"
                                    >
                                        ¿Olvidaste tu contraseña?
                                    </Link>
                                )}
                            </div>

                            <PrimaryButton
                                className="w-full justify-center bg-gradient-to-r from-[#FCB3AD] to-[#C6C7F8] hover:from-[#C6C7F8] hover:to-[#FCB3AD] transition-all duration-300"
                                disabled={processing}
                            >
                                {processing ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                            </PrimaryButton>
                        </form>
                    </div>

                    <div className="text-center mt-6 text-sm text-gray-600">
                        © {new Date().getFullYear()} TECNOPRO. Todos los derechos reservados.
                    </div>
                </div>
            </div>
        </GuestLayout>
    );
}
