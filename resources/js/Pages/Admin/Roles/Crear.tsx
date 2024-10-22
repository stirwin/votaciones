import React, { useState } from 'react';
import { useForm } from '@inertiajs/react';

export default function Create({ permissions }) {
    const { data, setData, post, errors } = useForm({
        name: '',
        permissions: [],
    });

    const handleCheckboxChange = (permission) => {
        setData('permissions', prev =>
            prev.includes(permission)
                ? prev.filter(p => p !== permission)
                : [...prev, permission]
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/roles');
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Nombre del Rol</label>
                <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} />
                {errors.name && <div>{errors.name}</div>}
            </div>

            <div>
                <label>Permisos</label>
                {permissions.map((permission) => (
                    <div key={permission.id}>
                        <input
                            type="checkbox"
                            checked={data.permissions.includes(permission.name)}
                            onChange={() => handleCheckboxChange(permission.name)}
                        />
                        <span>{permission.name}</span>
                    </div>
                ))}
            </div>

            <button type="submit">Crear</button>
        </form>
    );
}
