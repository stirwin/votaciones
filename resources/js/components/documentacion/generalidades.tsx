import React from "react";
import { Info } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";

export default function Generalidades() {
    return (
        <div className="bg-white min-h-screen p-6">
            <h1 className="text-4xl font-bold mb-8 text-gray-800 border-b-2 border-blue-200 pb-4">
                Generalidades de proyecto de aula
            </h1>

            <div className="space-y-12">
                <section>
                    <h2 className="text-3xl font-semibold mb-6 text-blue-800">Fundamentos</h2>
                    <Card>
                        <CardContent className="p-6">
                            <p className="text-gray-700 mb-6">
                                El proyecto de aula es la estrategia pedagógica curricular más significativa del Tecnológico Comfenalco, 
                                porque dinamiza el carácter interdisciplinario, investigativo, participativo y contextualizado del Modelo Pedagógico.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <Card className="bg-blue-50 border-t-4 border-blue-400">
                                    <CardContent className="p-4">
                                        <h3 className="text-xl font-semibold mb-2 text-blue-800">Fundamentos</h3>
                                        <p className="text-gray-600">
                                            Está fundamentado en el Aprendizaje basado en problemas, aprendizaje autónomo y significativo, 
                                            así como, el trabajo colaborativo y cooperativo.
                                        </p>
                                    </CardContent>
                                </Card>
                                <Card className="bg-green-50 border-t-4 border-green-400">
                                    <CardContent className="p-4">
                                        <h3 className="text-xl font-semibold mb-2 text-green-800">Metodología</h3>
                                        <p className="text-gray-600">
                                            En esta estrategia los estudiantes y docentes proponen soluciones a problemas del contexto 
                                            utilizando la investigación formativa, a través de tutorías individuales y colectivas.
                                        </p>
                                    </CardContent>
                                </Card>
                                <Card className="bg-yellow-50 border-t-4 border-yellow-400">
                                    <CardContent className="p-4">
                                        <h3 className="text-xl font-semibold mb-2 text-yellow-800">Beneficios</h3>
                                        <p className="text-gray-600">
                                            Permite el desarrollo de competencias y saberes en los estudiantes desde las distintas 
                                            asignaturas del currículo, posibilitando la formación integral y la investigación formativa (PEI, 2021).
                                        </p>
                                    </CardContent>
                                </Card>
                            </div>
                        </CardContent>
                    </Card>
                </section>

                <section>
                    <h2 className="text-3xl font-semibold mb-6 text-blue-800">Propósitos del proyecto de aula</h2>
                    <Card>
                        <CardContent className="p-6">
                            <p className="text-gray-700 mb-6">
                                El proyecto de aula es una estrategia integral que fomenta el aprendizaje significativo, 
                                el desarrollo de competencias y la investigación formativa, alineándose con los principios 
                                del modelo pedagógico del Tecnológico Comfenalco.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {[
                                    { title: "Investigativo", desc: "Promover la investigación formativa." },
                                    { title: "Participativo", desc: "Fomentar el trabajo colaborativo y participativo entre docentes y estudiantes." },
                                    { title: "Contextualizado", desc: "Resolver problemas contextualizados dando respuestas a realidades determinadas." },
                                    { title: "Aprendizaje Significativo", desc: "Pasar de un aprendizaje convencional a un aprendizaje significativo." },
                                    { title: "Desarrollo de Competencias", desc: "Desarrollar competencias específicas y genéricas." },
                                    { title: "Seguimiento y Evaluación", desc: "Asegurar el seguimiento y evaluación de los resultados de aprendizaje." },
                                ].map((item, index) => (
                                    <Card key={index} className="bg-gray-50 border-l-4 border-blue-400">
                                        <CardContent className="p-4">
                                            <h3 className="text-xl font-semibold mb-2 text-blue-800">{item.title}</h3>
                                            <p className="text-gray-600">{item.desc}</p>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </section>

                <section>
                    <h2 className="text-3xl font-semibold mb-6 text-blue-800">Articulación del proyecto de aula</h2>
                    <Card>
                        <CardContent className="p-6">
                            <p className="text-gray-700 mb-6">
                                En la práctica, el currículo se operacionaliza a partir de la integración del modelo pedagógico y el proyecto de aula.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <Card className="bg-blue-50">
                                    <CardContent className="p-4">
                                        <p className="text-gray-600">
                                            El componente investigativo en el modelo significa que las lógicas para el descubrimiento 
                                            de las ciencias y las disciplinas se enmarcan desde un método científico que orienta la 
                                            enseñanza y la práctica tanto de docentes como de estudiantes en su relación con el saber.
                                        </p>
                                    </CardContent>
                                </Card>
                                <Card className="bg-green-50">
                                    <CardContent className="p-4">
                                        <p className="text-gray-600">
                                            Lo contextualizado implica que los problemas específicos del entorno se constituyen como 
                                            el centro de la discusión académica, planteados para ser resueltos colectivamente en el 
                                            espacio de formación.
                                        </p>
                                    </CardContent>
                                </Card>
                            </div>
                            <p className="text-gray-700">
                                La interdisciplinariedad se entiende como el escenario donde convergen los diferentes saberes y 
                                conocimientos provenientes de diferentes campos disciplinares, orientados a la resolución de 
                                problemas en cada semestre de formación.
                            </p>
                        </CardContent>
                    </Card>
                </section>

                <section>
                    <h2 className="text-3xl font-semibold mb-6 text-blue-800">Referentes conceptuales</h2>
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row items-start space-x-0 md:space-x-6">
                                <div className="flex-shrink-0 w-full md:w-1/2 mb-6 md:mb-0">
                                    <img
                                        src="/picture/a3.png"
                                        alt="Referentes conceptuales"
                                        className="rounded-lg w-full h-auto shadow-md border-4 border-blue-100"
                                    />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-semibold text-blue-800 mb-4">
                                        Referentes conceptuales del aprendizaje basado en problemas y el constructivismo
                                    </h3>
                                    <p className="text-gray-700">
                                        El modelo pedagógico se desarrolla en coherencia con propuestas pedagógicas 
                                        socio-constructivistas, aprendizaje mediado y contextualizado, enmarcadas en teorías de 
                                        aprendizaje social y cognitivo que privilegian la relación entre los sujetos en el proceso de formación.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </section>

                <div className="mt-8 p-4 bg-blue-50 border-l-4 border-blue-400 rounded shadow-sm">
                    <div className="flex items-center">
                        <Info className="h-6 w-6 text-blue-500 mr-2" />
                        <strong className="text-blue-800">Nota:</strong>
                    </div>
                    <p className="mt-2 text-gray-700">
                        El proyecto de aula es una estrategia fundamental en el proceso de aprendizaje y 
                        desarrollo de competencias en el Tecnológico Comfenalco.
                    </p>
                </div>
            </div>
        </div>
    );
}