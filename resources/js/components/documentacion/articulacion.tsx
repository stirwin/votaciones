import React from "react";
import Atropos from "atropos/react";
import "atropos/css";

export default function Articulacion() {
    return (
        <div className="bg-gradient-to-b from-green-50 to-gray-100 px-6 py-12 space-y-12 transition-opacity duration-500 ease-in">
            <h1
                className="text-5xl font-bold mb-8 text-gray-800 border-b-4 border-blue-600 pb-4"
                id="generalidades-proyecto-aula"
            >
                Articulación del proyecto de aula
            </h1>

            <div className="space-y-10">
                <div className="pb-6 transition-colors duration-300 hover:bg-blue-200 hover:shadow-lg hover:border-l-4 hover:border-blue-600 rounded-lg p-6">
                    <h2 className="text-2xl font-semibold text-blue-800 transition-transform duration-200 hover:scale-105 hover:text-blue-600">
                        Evaluación Formativa para el Proyecto de Aula
                    </h2>
                    <p className="mt-2 text-gray-700">
                        El seguimiento, valoración y evaluación del proyecto de
                        aula se realiza a través de espacios concertados de
                        tutorías individuales y colectivas con los grupos de
                        trabajo que desarrollan la actividad.
                    </p>
                </div>

                <Atropos
                    className="atropos-root w-full max-w-full mx-auto mt-6"
                    activeOffset={40}
                    shadowScale={1.05}
                >
                    <img
                        src="/picture/a1.png"
                        alt="Descripción de la imagen"
                        className="rounded-lg w-full h-auto"
                        data-atropos-offset="1"
                    />
                </Atropos>

                <div className="pb-6 transition-colors duration-300 hover:bg-pink-200 hover:shadow-lg hover:border-l-4 hover:border-pink-800 rounded-lg p-6">
                    <h2 className="text-2xl font-semibold text-pink-800 transition-transform duration-200 hover:scale-105 hover:text-pink-600">
                        Proceso de Evaluación
                    </h2>
                    <p className="mt-2 text-gray-700">
                        Al finalizar, se realiza una presentación general de los
                        resultados. Durante este evento se evidencia el logro de
                        las competencias específicas y genéricas de las
                        asignaturas que integran el proyecto de aula.
                    </p>
                </div>

                <div className="bg-green-100 p-6 rounded-lg transition-shadow duration-200 hover:shadow-2xl flex items-start space-x-4">
                    <div className="flex-1">
                        <h2 className="text-2xl font-semibold text-green-800 transition-transform duration-200 hover:scale-105 hover:text-green-600">
                            Articulación del Proyecto de Aula con las Funciones
                            Sustantivas y Otras Unidades Académicas
                        </h2>
                        <p className="mt-2 text-gray-700">
                            La figura X presenta la interacción permanente entre
                            la investigación, la docencia y la proyección social
                            dentro del proyecto de aula, entendiendo que es en
                            su interior donde se concretan actividades
                            sustantivas de la práctica académica institucional.
                        </p>
                    </div>

                    <Atropos
                        className="atropos-root flex-shrink-0 w-1/2 max-w-md mx-auto"
                        activeOffset={40}
                        shadowScale={1.05}
                    >
                        <img
                            src="/picture/a2.jpg"
                            alt="Descripción de la imagen"
                            className="rounded-lg w-full h-auto mx-auto"
                            data-atropos-offset="1"
                        />
                    </Atropos>
                </div>

                <svg
                    className="mx-auto w-full h-12 text-green-500 transform transition-transform duration-300 hover:scale-110"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1000 12"
                >
                    <line
                        x1="30"
                        y1="6"
                        x2="970"
                        y2="6"
                        stroke="#4caf50"
                        strokeWidth="3"
                    >
                        <animate
                            attributeName="stroke-dasharray"
                            values="10 20; 20 10; 10 20"
                            dur="2s"
                            repeatCount="indefinite"
                        />
                    </line>
                    <circle cx="30" cy="6" r="6" fill="#4caf50">
                        <animate
                            attributeName="r"
                            values="6;10;6"
                            dur="1.5s"
                            repeatCount="indefinite"
                        />
                    </circle>
                    <circle cx="970" cy="6" r="6" fill="#4caf50">
                        <animate
                            attributeName="r"
                            values="6;10;6"
                            dur="1.5s"
                            repeatCount="indefinite"
                        />
                    </circle>
                </svg>

                <div className="flex flex-wrap gap-4">
                    <div className="bg-yellow-100 p-6 rounded-lg transition-shadow duration-200 hover:shadow-2xl flex-1 min-w-[280px]">
                        <h2
                            className="text-2xl font-semibold text-yellow-800 transition-transform duration-200 hover:scale-105 hover:text-yellow-600"
                            id="proyecto-aula-docencia"
                        >
                            Proyecto de aula y docencia
                        </h2>
                        <p className="mt-2 text-gray-700">
                            Las asignaturas de un respectivo semestre académico
                            se conectan entre sí a través de los núcleos
                            problémicos previamente construidos en el plan de
                            estudios. Estos núcleos se crean considerando tres
                            elementos clave:
                        </p>
                        <ul className="mt-4 list-disc pl-5 text-gray-700 space-y-2">
                            <li>
                                Las situaciones específicas del contexto real y
                                disciplinario
                            </li>
                            <li>Las competencias previas de los estudiantes</li>
                            <li>
                                Las metas de formación del programa, que se
                                reflejan en el desarrollo de competencias
                                genéricas y específicas
                            </li>
                        </ul>
                    </div>

                    <div className="bg-purple-100 p-6 rounded-lg transition-shadow duration-200 hover:shadow-2xl flex-1 min-w-[280px]">
                        <h2
                            className="text-2xl font-semibold text-purple-800 transition-transform duration-200 hover:scale-105 hover:text-purple-600"
                            id="proyecto-aula-investigacion"
                        >
                            Proyecto de aula e Investigación
                        </h2>
                        <p className="mt-2 text-gray-700">
                            El diálogo constante entre la investigación y la
                            docencia es esencial para vincular el método
                            científico con los procesos de
                            enseñanza-aprendizaje. Esta sinergia se convierte en
                            una estrategia pedagógica fundamental para
                            comprender los conocimientos disciplinarios y
                            profesionales desde una base científica.
                        </p>
                        <ul className="mt-4 list-disc pl-5 text-gray-700 space-y-2">
                            <li>
                                Busca aplicar estos conocimientos en entornos
                                reales, beneficiando así tanto la formación de
                                los estudiantes como la generación de
                                conocimiento y el avance tecnológico.
                            </li>
                            <li>
                                La investigación transforma el conocimiento y
                                los procesos formativos en objetos que requieren
                                una reflexión activa y una intervención continua
                                por parte de todos los involucrados en el acto
                                pedagógico.
                            </li>
                            <li>
                                La institución promueve una pedagogía donde la
                                investigación se convierte en una parte integral
                                del proceso de aprendizaje y enseñanza.
                            </li>
                            <li>
                                Esto implica una reconfiguración de la práctica
                                docente y una consolidación de la cultura de
                                investigación e innovación.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
