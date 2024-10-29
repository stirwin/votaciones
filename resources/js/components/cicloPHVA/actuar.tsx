import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Loader } from "lucide-react"; // Icono de advertencia
import axios from 'axios';

export default function Actuar() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [actuarActivated, setActuarActivated] = useState(false);
    const [actuarActividadId, setActuarActividadId] = useState(null);
    const [loading, setLoading] = useState(true); // Nuevo estado para controlar la carga

    useEffect(() => {
        // Obtener el estado de activación de "Actuar"
        axios.get('/api/actuar-activated')
            .then(response => {
                setActuarActivated(response.data.activated);
                setActuarActividadId(response.data.actividad_id);
            })
            .catch(error => {
                console.error('Error al obtener el estado de "Actuar":', error);
            })
            .finally(() => {
                setLoading(false); // Datos cargados, establecer loading a false
            });
    }, []);

    const handleConfirm = () => {
        // Marcar "Actuar" como activado
        axios.post('/api/actividad-semestre/update', {
            actividad_id: actuarActividadId,
            realizado: true,
            semestre: 'General' // Para el ciclo ACTUAR usamos "General"
        })
        .then(response => {
            setIsModalOpen(false);
            setActuarActivated(true);
            window.location.href = "/dashboard/ciclophva/actuar";
        })
        .catch(error => {
            console.error('Error al activar "Actuar":', error);
        });
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const handleClick = () => {
        if (loading) {
            // Si aún está cargando, no hacemos nada
            return;
        }

        if (actuarActivated) {
            // Si ya está activado, redirigir directamente
            window.location.href = "/dashboard/ciclophva/actuar";
        } else {
            // Mostrar el modal
            setIsModalOpen(true);
        }
    };

    return (
        <div>
            <div
                onClick={handleClick}
                className={`h-[140px] w-[143px] bg-[#CFF7D3] flex justify-center items-center rounded-bl-[60px] hover:text-lg cursor-pointer transition-all ease-out duration-200 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                style={{ pointerEvents: loading ? 'none' : 'auto' }} // Deshabilitar interacción si está cargando
            >
                {loading ? (
                    <div className="flex items-center gap-2">
                        <Loader className="animate-spin" size={20} />
                        <p className="font-medium">Actuar</p>
                    </div>
                ) : (
                    <p className="font-medium">Actuar</p>
                )}
            </div>

            {isModalOpen && (
                <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                    <DialogContent>
                        <DialogHeader className="flex items-center gap-2">
                            {/* Icono de alerta en amarillo claro */}
                            <AlertTriangle className="text-yellow-500" size={24} />
                            <DialogTitle>Activar ciclo "Actuar"</DialogTitle>
                        </DialogHeader>
                        <DialogDescription className="pl-8 mt-2">
                            ¿Estás seguro de que quieres activar el ciclo "Actuar"? Recuerda que debes haber completado todas las actividades de los ciclos anteriores.
                            <br /><br />
                            Al activar este ciclo, el sistema recopilará todos los datos y la IA generará un informe detallado para la identificación de acciones de mejora e intervención de los procesos.
                        </DialogDescription>
                        <div className="flex justify-end gap-4 mt-4">
                            <Button variant="outline" onClick={handleCancel}>
                                Cerrar
                            </Button>
                            <Button onClick={handleConfirm} variant="default">
                                Sí, activar
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            )}
        </div>
    );
}
