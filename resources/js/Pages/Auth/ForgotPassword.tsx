import InputError from '@/components/InputError';
import InputLabel from '@/components/InputLabel';
import PrimaryButton from '@/components/PrimaryButton';
import TextInput from '@/components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <GuestLayout>
        <Head title="Recuperar Contraseña" />
        <div className="flex justify-center mb-8">
                    <img src="proAula2.png" alt="Logo" className="h-24 w-auto" />
                </div>
        <div className="mb-4 text-sm text-gray-600">
            ¿Olvidaste tu contraseña? Ingresa tu email y te enviaremos un enlace para restablecerla.
        </div>

        {status && (
            <div className="mb-4 text-sm font-medium text-green-600">
                {status}
            </div>
        )}

        <form onSubmit={submit} className="space-y-4">
            <div>
                <InputLabel htmlFor="email" value="Email" />
                <TextInput
                    id="email"
                    type="email"
                    name="email"
                    value={data.email}
                    className="mt-1 block w-full"
                    autoComplete="email"
                    isFocused
                    onChange={(e) => setData('email', e.target.value)}
                />
                <InputError message={errors.email} className="mt-2" />
            </div>

            <div className="flex items-center justify-between">
                <Link
                    href={route('login')}
                    className="text-sm text-[#4F46E5] hover:text-[#4338CA]"
                >
                    Volver al login
                </Link>
                
                <PrimaryButton disabled={processing}>
                    Enviar enlace de recuperación
                </PrimaryButton>
            </div>
        </form>
    </GuestLayout>
    );
}
