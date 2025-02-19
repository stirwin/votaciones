import Checkbox from '@/components/Checkbox';
import InputError from '@/components/InputError';
import InputLabel from '@/components/InputLabel';
import PrimaryButton from '@/components/PrimaryButton';
import TextInput from '@/components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { LockKeyhole, User } from 'lucide-react';
import { GoogleReCaptchaProvider, GoogleReCaptcha } from 'react-google-recaptcha-v3';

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

    const [recaptchaReady, setRecaptchaReady] = useState(false);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GoogleReCaptchaProvider 
    reCaptchaKey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
    language="es"
    useRecaptchaNet={true}
    useEnterprise={false}
    scriptProps={{
        async: true,
        defer: true,
        appendTo: 'body',
        nonce: undefined
    }}
>
        <GuestLayout>
            <Head title="Iniciar Sesión | PROAULA" />

            <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="w-full max-w-md">
                    <div className="bg-white px-8 py-10 rounded-lg shadow-lg">
                        {/* Logo y Título */}
                        <div className="text-center mb-8">
                            <div className="flex justify-center mb-4">
                                <div className="w-[130px] h-[130px] rounded-lg flex items-center justify-center">
                                    <img src="proAula2.png" alt="" />
                                </div>
                            </div>
                           
                            <p className="text-sm text-gray-600">
                                Sistema de Gestión a través del Ciclo PHVA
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
                                className="w-full justify-center bg-[#2A4365] hover:from-[#2A4365] hover:to-[#FCB3AD] transition-all duration-300"
                                disabled={processing}
                            >
                                {processing ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                            </PrimaryButton>
                        </form>
                    </div>

                    <div className="text-center mt-6 text-sm text-gray-600">
                        {new Date().getFullYear()} PROAULA. Todos los derechos reservados.
                    </div>
                </div>
            </div>
        </GuestLayout>
        </GoogleReCaptchaProvider>
    );
}
