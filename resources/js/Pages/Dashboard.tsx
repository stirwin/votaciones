import React, { useState, useEffect } from 'react';
import { Inertia } from '@inertiajs/inertia';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { motion } from "framer-motion";
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { usePage } from '@inertiajs/react';
import { PageProps } from '@inertiajs/core';

// Define interfaces for the data structure
interface Candidate {
  id: number | string;
  first_name: string;
  last_name: string;
  photo?: string;
  program?: string;
  lema?: string;
  [key: string]: any; // For any additional properties
}

interface Organ {
  id: number | string;
  name: string;
  [key: string]: any; // For any additional properties
}

interface DashboardProps {
  organs: Organ[];
  candidatesByOrgan: {
    [key: string]: Candidate[];
  };
  hasVoted: boolean;
  userRole: string;
  [key: string]: any; // For any additional props
}

interface PagePropsWithDashboard extends PageProps {
  props: DashboardProps;
}

export default function Dashboard({ organs, candidatesByOrgan, hasVoted, userRole }: DashboardProps) {

  const [selectedVotes, setSelectedVotes] = useState<Record<string, number | string | null>>({});

  // Estado para saber si la votación está completa
  const [votacionCompleta, setVotacionCompleta] = useState<boolean>(false);

  // Estado para controlar el órgano actual (slide)
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  // Efectos de animación
  const fadeVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const handleVote = (organId: string | number, candidateId: string | number | null) => {
    setSelectedVotes(prev => ({ ...prev, [String(organId)]: candidateId }));
  };

  // Navegar al órgano anterior
  const handlePrev = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  // Navegar al siguiente órgano o finalizar
  const handleNext = () => {
    const currentOrganId = organs[currentSlide].id;
    // Si aún no se ha seleccionado nada para el órgano actual, no se permite continuar
    if (selectedVotes[String(currentOrganId)] === undefined) {
      return;
    }
    if (currentSlide < organs.length - 1) {
      setCurrentSlide(prev => prev + 1);
    } else {
      // Al llegar al último órgano, finaliza la votación
      submitVotes();
    }
  };

  // Finalizar votación
  const submitVotes = () => {
    Inertia.post('/vote', selectedVotes, {
      onSuccess: () => {
        setVotacionCompleta(true);
      }
    });
  };

  // Si el usuario ya votó, cerramos la sesión automáticamente en 15 segundos
  useEffect(() => {
    if (hasVoted) {
      const timer = setTimeout(() => {
        Inertia.post(route("logout"));
      }, 15000); // 15,000 ms = 15 segundos

      return () => clearTimeout(timer);
    }
  }, [hasVoted]);
  // Si el usuario ya votó, se le muestra el mensaje de "Ya ha votado"
  if (hasVoted) {
    return (
      <AuthenticatedLayout header={<h2 className="text-xl font-semibold text-gray-800">Dashboard</h2>}>
        <Head title="Dashboard" />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeVariants}
          className="bg-white/70 backdrop-blur-sm rounded-xl border border-gray-200/50 shadow-sm p-8 text-center"
        >
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">¡Votación Completada!</h1>
            <p className="text-gray-600 max-w-lg mx-auto">
              Gracias por participar en las Elecciones Institucionales. Tu voto ha sido registrado exitosamente.
            </p>
          </div>

          <Link href={route('logout')} method="post" as="button"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-full shadow-md transition-colors"
          >

            Volver al inicio
          </Link>
        </motion.div>
      </AuthenticatedLayout>
    );
  }

  // Si no hay órganos, se muestra un mensaje
  if (!organs || organs.length === 0) {
    return <AuthenticatedLayout header={<h2 className="text-xl font-semibold text-gray-800">Dashboard</h2>}>
      <Head title="Dashboard" />
      <div className="flex flex-col items-center  text-center p-8">No hay órganos disponibles para votar.
      {userRole === 'admin' && (
        <div className="flex justify-end mb-4 mt-5">
          <Link 
            href={route('admin.dashboard')} 
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md shadow-sm text-sm font-medium"
          >
            Panel de Administrador
          </Link>
        </div>
      )}</div>
    </AuthenticatedLayout>;
  }



  return (
    <AuthenticatedLayout header={<h2 className="text-xl font-semibold text-gray-800">Dashboard</h2>}>
      <Head title="Dashboard" />
        {/* Botón de administrador (solo visible para admins) */}
      
      <div className="max-w-4xl mx-auto">
        {!votacionCompleta && (
          <motion.div
            key={`slide-${currentSlide}`}
            initial="hidden"
            animate="visible"
            variants={fadeVariants}
            className="bg-white/70 backdrop-blur-sm rounded-xl border border-gray-200/50 shadow-sm p-6"
          >
            {/* Encabezado del slide */}
            <div className="mb-6 text-center">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                {organs[currentSlide].name}
              </h1>
              <p className="text-gray-500">Seleccione un candidato para este órgano</p>
              <div className="flex justify-center gap-1 mt-4">
                {organs.map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 w-12 rounded-full ${index === currentSlide ? "bg-blue-500/60" : "bg-gray-300/60"}`}
                  />
                ))}
              </div>
            </div>

            {/* Listado de candidatos para el órgano actual */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {candidatesByOrgan[organs[currentSlide].id]?.map((candidato: Candidate) => (
                <Card
                  key={candidato.id}
                  className={cn(
                    "cursor-pointer transition-all duration-300 hover:shadow-lg overflow-hidden",
                    selectedVotes[organs[currentSlide].id] === candidato.id
                      ? "border-2 border-blue-500 bg-blue-50/50 transform scale-[1.02]"
                      : "border border-gray-200/70 bg-white/80 hover:border-blue-200"
                  )}
                  onClick={() => handleVote(organs[currentSlide].id, candidato.id)}
                >
                  <div
                    className={cn(
                      "h-2 w-full",
                      selectedVotes[organs[currentSlide].id] === candidato.id ? "bg-blue-500" : "bg-gray-200"
                    )}
                  />
                  <CardContent className="p-5 flex flex-col items-center">
                    <div className="relative mb-4 mt-1">
                      <div className="h-24 w-24 rounded-full overflow-hidden border-4 border-white shadow-md">
                        <img
                          src={candidato.photo ? `/storage/${candidato.photo}` : "/sinfoto.png"}
                          alt={`${candidato.first_name} ${candidato.last_name}`}
                          className="w-full h-full object-cover bg-gray-200"
                          loading="lazy"
                          onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                            const target = e.target as HTMLImageElement;
                            target.src = '/sinfoto.png'; // Fallback doble
                          }}
                        />
                      </div>
                      {selectedVotes[organs[currentSlide].id] === candidato.id && (
                        <div className="absolute -right-1 -top-1 bg-white rounded-full p-0.5 shadow-md">
                          <div className="bg-green-500 rounded-full p-1">
                            <CheckCircle2 className="h-5 w-5 text-white" />
                          </div>
                        </div>
                      )}
                    </div>
                    <h3 className="font-bold text-lg text-gray-800 mb-1 text-center">
                      {candidato.first_name} {candidato.last_name}
                    </h3>
                    <div className="bg-blue-50 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full mb-2">
                      {candidato.program || "Programa"}
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 w-full mb-3">
                      <p className="text-sm text-gray-600 italic text-center">
                        {candidato.lema || "Propuesta del candidato"}
                      </p>
                    </div>

                    <Button
                      variant={selectedVotes[organs[currentSlide].id] === candidato.id ? "default" : "outline"}
                      className={cn(
                        "w-full mt-auto",
                        selectedVotes[organs[currentSlide].id] === candidato.id
                          ? "bg-blue-600 hover:bg-blue-700 text-white"
                          : "border-blue-200 text-blue-700 hover:bg-blue-50"
                      )}
                    >
                      {selectedVotes[organs[currentSlide].id] === candidato.id ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 mr-2" /> Seleccionado
                        </>
                      ) : (
                        "Seleccionar Candidato"
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}

              {/* Opción de voto en blanco */}
              <Card
                className={cn(
                  "cursor-pointer transition-all duration-300 hover:shadow-lg overflow-hidden",
                  selectedVotes[organs[currentSlide].id] === null
                    ? "border-2 border-blue-500 bg-blue-50/50 transform scale-[1.02]"
                    : "border border-gray-200/70 bg-white/80 hover:border-blue-200"
                )}
                onClick={() => handleVote(organs[currentSlide].id, null)}
              >
                <div
                  className={cn(
                    "h-2 w-full",
                    selectedVotes[organs[currentSlide].id] === null ? "bg-blue-500" : "bg-gray-200"
                  )}
                />
                <CardContent className="p-5 flex flex-col items-center">
                  <div className="relative mb-4 mt-1">
                    <div className="h-24 w-24 rounded-full overflow-hidden border-4 border-white shadow-md bg-gray-100 flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-12 w-12 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>
                    {selectedVotes[organs[currentSlide].id] === null && (
                      <div className="absolute -right-1 -top-1 bg-white rounded-full p-0.5 shadow-md">
                        <div className="bg-green-500 rounded-full p-1">
                          <CheckCircle2 className="h-5 w-5 text-white" />
                        </div>
                      </div>
                    )}
                  </div>
                  <h3 className="font-bold text-lg text-gray-800 mb-1 text-center">Voto en Blanco</h3>
                  <div className="bg-gray-50 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full mb-2">
                    Opción oficial
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 w-full mb-3">
                    <p className="text-sm text-gray-600 italic text-center">
                      "El voto en blanco es una expresión democrática válida"
                    </p>
                  </div>

                  <Button
                    variant={selectedVotes[organs[currentSlide].id] === null ? "default" : "outline"}
                    className={cn(
                      "w-full mt-auto",
                      selectedVotes[organs[currentSlide].id] === null
                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                        : "border-blue-200 text-blue-700 hover:bg-blue-50"
                    )}
                  >
                    {selectedVotes[organs[currentSlide].id] === null ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 mr-2" /> Seleccionado
                      </>
                    ) : (
                      "Seleccionar Voto en Blanco"
                    )}
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={handlePrev}
                disabled={currentSlide === 0}
                className="bg-white/70 border-gray-200"
              >
                <ChevronLeft size={18} className="mr-1" />
                Anterior
              </Button>

              <Button
                onClick={handleNext}
                disabled={selectedVotes[organs[currentSlide].id] === undefined}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-full shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {currentSlide === organs.length - 1 ? "Finalizar votación" : "Siguiente"}
                {currentSlide !== organs.length - 1 && <ChevronRight size={18} className="ml-1" />}
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </AuthenticatedLayout>
  );
}
