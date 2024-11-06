import { Info } from "lucide-react";
import React from "react";
import { Card, CardContent } from "../ui/card";
import Atropos from "atropos/react";
import "atropos/css";

export default function Generalidades() {
    return (
        <>
            <div className="bg-gradient-to-b from-amber-50 to-blue-50 px-6 py-12 space-y-12 transition-opacity duration-500 ease-in">
                <h1
                    className="text-5xl font-bold mb-8 text-gray-800 border-b-4 border-blue-600 pb-4"
                    id="generalidades-proyecto-aula"
                >
                    Generalidades de proyecto de aula
                </h1>

                <div className="prose max-w-none">
                    <p className="lead text-gray-700">
                        El proyecto de aula es la estrategia pedagógica
                        curricular más significativa del Tecnológico Comfenalco,
                        porque dinamiza el carácter interdisciplinario,
                        investigativo, participativo y contextualizado del
                        Modelo Pedagógico.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 mt-8">
                        <div className="flex-1 p-4 bg-blue-100 rounded-lg shadow-md transition-transform hover:scale-105">
                            <h2 className="text-2xl font-semibold mb-4 text-blue-700">
                                Fundamentos
                            </h2>
                            <p className="text-gray-600">
                                Está fundamentado en el Aprendizaje basado en
                                problemas, aprendizaje autónomo y significativo,
                                así como, el trabajo colaborativo y cooperativo.
                            </p>
                        </div>

                        <div className="flex-1 p-4 bg-green-100 rounded-lg shadow-md transition-transform hover:scale-105">
                            <h2 className="text-2xl font-semibold mb-4 text-green-700">
                                Metodología
                            </h2>
                            <p className="text-gray-600">
                                En esta estrategia los estudiantes y docentes
                                proponen soluciones a problemas del contexto
                                utilizando la investigación formativa, a través
                                de tutorías individuales y colectivas.
                            </p>
                        </div>

                        <div className="flex-1 p-4 bg-yellow-100 rounded-lg shadow-md transition-transform hover:scale-105">
                            <h2 className="text-2xl font-semibold mb-4 text-yellow-700">
                                Beneficios
                            </h2>
                            <p className="text-gray-600">
                                Permite el desarrollo de competencias y saberes
                                en los estudiantes desde las distintas
                                asignaturas del currículo, posibilitando la
                                formación integral y la investigación formativa
                                (PEI, 2021).
                            </p>
                        </div>
                    </div>

                    <div className="my-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded shadow-lg">
                        <div className="flex items-center">
                            <Info className="h-6 w-6 text-blue-500 mr-2" />
                            <strong>Nota:</strong>
                        </div>
                        <p className="mt-2 text-gray-700">
                            El proyecto de aula es una estrategia fundamental en
                            el proceso de aprendizaje y desarrollo de
                            competencias en el Tecnológico Comfenalco.
                        </p>
                    </div>

                    <h2
                        className="text-2xl font-semibold mt-8 mb-4 "
                        id="propositos-proyecto-aula"
                    >
                        Propósitos del proyecto de aula
                    </h2>
                    <p className="text-gray-700">
                        El proyecto de aula es una estrategia integral que
                        fomenta el aprendizaje significativo, el desarrollo de
                        competencias y la investigación formativa, alineándose
                        con los principios del modelo pedagógico del Tecnológico
                        Comfenalco.
                    </p>

                    <div className="grid md:grid-cols-2 gap-4 my-6">
                        <Card className="transition-transform hover:scale-105 bg-blue-100 rounded-lg shadow-md">
                            <CardContent className="p-4">
                                <h3 className="text-lg font-semibold mb-2 text-blue-700">
                                    Investigativo
                                </h3>
                                <p className="text-gray-600">
                                    Promover la investigación formativa.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="transition-transform hover:scale-105 bg-green-100 rounded-lg shadow-md">
                            <CardContent className="p-4">
                                <h3 className="text-lg font-semibold mb-2 text-green-700">
                                    Participativo
                                </h3>
                                <p className="text-gray-600">
                                    Fomentar el trabajo colaborativo y
                                    participativo entre docentes y estudiantes.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="transition-transform hover:scale-105 bg-yellow-100 rounded-lg shadow-md">
                            <CardContent className="p-4">
                                <h3 className="text-lg font-semibold mb-2 text-yellow-700">
                                    Contextualizado
                                </h3>
                                <p className="text-gray-600">
                                    Resolver problemas contextualizados dando
                                    respuestas a realidades determinadas.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="transition-transform hover:scale-105 bg-purple-100 rounded-lg shadow-md">
                            <CardContent className="p-4">
                                <h3 className="text-lg font-semibold mb-2 text-purple-700">
                                    Aprendizaje Significativo
                                </h3>
                                <p className="text-gray-600">
                                    Pasar de un aprendizaje convencional a un
                                    aprendizaje significativo.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="transition-transform hover:scale-105 bg-teal-100 rounded-lg shadow-md">
                            <CardContent className="p-4">
                                <h3 className="text-lg font-semibold mb-2 text-teal-700">
                                    Desarrollo de Competencias
                                </h3>
                                <p className="text-gray-600">
                                    Desarrollar competencias específicas y
                                    genéricas.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="transition-transform hover:scale-105 bg-orange-100 rounded-lg shadow-md">
                            <CardContent className="p-4">
                                <h3 className="text-lg font-semibold mb-2 text-orange-700">
                                    Seguimiento y Evaluación
                                </h3>
                                <p className="text-gray-600">
                                    Asegurar el seguimiento y evaluación de los
                                    resultados de aprendizaje.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="transition-transform hover:scale-105 bg-pink-100 rounded-lg shadow-md">
                            <CardContent className="p-4">
                                <h3 className="text-lg font-semibold mb-2 text-pink-700">
                                    Integralidad del Currículo
                                </h3>
                                <p className="text-gray-600">
                                    Garantizar la integralidad del currículo.
                                </p>
                            </CardContent>
                        </Card>
                    </div>

                    <h2
                        className="text-2xl font-semibold mt-8 mb-4 "
                        id="articulacion-modelo-pedagogico"
                    >
                        Articulación del proyecto de aula{" "}
                    </h2>
                    <p className="text-gray-700">
                        En la práctica, el currículo se operacionaliza a partir
                        de la integración del modelo pedagógico y el proyecto de
                        aula.
                    </p>

                    <div className="grid md:grid-cols-2 gap-4 my-6">
                        <Card className="transition-transform hover:scale-105 bg-blue-100 rounded-lg shadow-md">
                            <CardContent className="p-6">
                                <p className="text-gray-600">
                                    El componente investigativo en el modelo
                                    significa que las lógicas para el
                                    descubrimiento de las ciencias y las
                                    disciplinas se enmarcan desde un método
                                    científico que orienta la enseñanza y la
                                    práctica tanto de docentes como de
                                    estudiantes en su relación con el saber.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="transition-transform hover:scale-105 bg-green-100 rounded-lg shadow-md">
                            <CardContent className="p-6">
                                <p className="text-gray-600">
                                    Lo contextualizado implica que los problemas
                                    específicos del entorno se constituyen como
                                    el centro de la discusión académica,
                                    planteados para ser resueltos colectivamente
                                    en el espacio de formación.
                                </p>
                            </CardContent>
                        </Card>
                    </div>

                    <p className="text-gray-700">
                        La interdisciplinariedad se entiende como el escenario
                        donde convergen los diferentes saberes y conocimientos
                        provenientes de diferentes campos disciplinares,
                        orientados a la resolución de problemas en cada semestre
                        de formación.
                    </p>
                    <svg
                        className="mx-auto w-full h-16 text-blue-400 transform transition-transform duration-300 "
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 1000 30" // Ampliar el viewBox para adaptarse mejor
                    >
                        {/* Línea de ondas animada */}
                        <path
                            fill="none"
                            stroke="#1e90ff"
                            strokeWidth="3"
                            d="M 0 15 Q 100 5, 200 15 T 400 15 T 600 15 T 800 15 T 1000 15"
                        >
                            <animate
                                attributeName="d"
                                values="
        M 0 15 Q 100 5, 200 15 T 400 15 T 600 15 T 800 15 T 1000 15;
        M 0 15 Q 100 10, 200 20 T 400 15 T 600 10 T 800 15 T 1000 15;
        M 0 15 Q 100 5, 200 15 T 400 15 T 600 15 T 800 15 T 1000 15"
                                dur="3s"
                                repeatCount="indefinite"
                            />
                        </path>

                        {/* Puntos animados en los extremos */}
                        <circle cx="0" cy="15" r="4" fill="#1e90ff">
                            <animate
                                attributeName="cy"
                                values="15;10;15"
                                dur="2s"
                                repeatCount="indefinite"
                            />
                        </circle>
                        <circle cx="1000" cy="15" r="4" fill="#1e90ff">
                            <animate
                                attributeName="cy"
                                values="15;10;15"
                                dur="2s"
                                repeatCount="indefinite"
                            />
                        </circle>
                    </svg>

                    <div className="flex flex-col md:flex-row items-start space-x-4 mt-8 bg-gray-50 p-6 rounded-lg transition-shadow duration-200 hover:shadow-lg">
                    <div className="flex-shrink-0 w-1/2 max-w-md transition-transform duration-500 ease-in-out transform hover:scale-105 hover:-rotate-2">
    <img
        src="/picture/a3.png"
        alt="Descripción de la imagen"
        className="rounded-lg w-full h-auto"
        style={{
            backgroundColor: 'transparent', // Asegura que el fondo del PNG sea transparente
            boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.15)', // Controla la sombra para hacerla más sutil
            padding: '5px', // Opcional: añade espacio para que la sombra no toque directamente el borde de la imagen
            transition: 'box-shadow 0.3s ease, transform 0.5s ease', // Añade transiciones suaves a la sombra y la transformación
        }}
        onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0px 6px 25px rgba(0, 0, 0, 0.2)'; // Sombra más intensa al pasar el mouse
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0px 4px 15px rgba(0, 0, 0, 0.15)'; // Vuelve a la sombra original
        }}
    />
</div>


                        {/* Contenido de texto a la derecha de la imagen */}
                        <div>
                            <h2
                                className="text-2xl font-semibold text-green-800 transition-transform duration-200 hover:scale-105"
                                id="referentes-conceptuales"
                            >
                                Referentes conceptuales del aprendizaje basado
                                en problemas y el constructivismo
                            </h2>
                            <p className="text-gray-700 mt-2">
                                El modelo pedagógico se desarrolla en coherencia
                                con propuestas pedagógicas
                                socio-constructivistas, aprendizaje mediado y
                                contextualizado, enmarcadas en teorías de
                                aprendizaje social y cognitivo que privilegian
                                la relación entre los sujetos en el proceso de
                                formación.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
