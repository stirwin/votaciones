import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Estructura() {
    return (
        <div className="bg-white min-h-screen p-6">
            <h1 className="text-4xl font-bold mb-8 text-gray-800 border-b-2 border-blue-200 pb-4">
                Estructura de proyecto de aula
            </h1>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-2xl font-semibold text-blue-800">
                            Núcleos problémicos: Definición y diseño
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-700">
                            El núcleo problémico es el eje que dinamiza la apropiación y construcción de conocimientos por parte
                            del estudiante sobre saberes específicos en función de la solución de problemáticas disciplinares y del
                            contexto. Esto posibilita su rol participativo, activo y autónomo, favoreciendo el desarrollo de habilidades de
                            pensamiento crítico, reflexivo y propositivo.
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-2xl font-semibold text-purple-800">
                            Aspectos a considerar para la definición de núcleos problémicos
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-700">
                            Revisión en el documento maestro del programa, análisis de tendencias relacionadas con el perfil y las
                            competencias, análisis de problemas del contexto, definición de núcleos problémicos considerando los
                            semestres y asignaturas que convergen en la solución del problema.
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-2xl font-semibold text-green-800">
                            Fases metodológicas del proyecto de aula
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-700">
                            Para el desarrollo de la estrategia es necesario la identificación de las fases que deben completar los
                            estudiantes en su formación, con el fin de desarrollar habilidades del pensamiento que favorecen competencias
                            investigativas. Cada programa académico es autónomo en desarrollar las fases de manera gradual de acuerdo al
                            plan de formación, perfil ocupacional y los núcleos problémicos.
                        </p>
                    </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                    <Card className="border-l-4 border-yellow-400">
                        <CardHeader>
                            <CardTitle className="text-xl font-semibold text-yellow-800">
                                Fase 1: Contextualización
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-700 mb-4">
                                En esta fase, es fundamental profundizar en los términos "contexto" y "concepto" para establecer una
                                base sólida de conocimientos en los proyectos de aula. Al combinar el concepto teórico con el
                                análisis del entorno, se fortalece la conexión entre la teoría y la práctica.
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>Contexto: Entorno físico o situacional, ya sea político, histórico, cultural o de cualquier otra índole.</li>
                                <li>Concepto: Idea que se concibe o forma en el entendimiento.</li>
                                <li>Marco de investigación: Objeto de estudio, conceptos de estudio, sujeto de estudio, contexto de estudio.</li>
                            </ul>
                        </CardContent>
                    </Card>

                    <Card className="border-l-4 border-red-400">
                        <CardHeader>
                            <CardTitle className="text-xl font-semibold text-red-800">
                                Fase 2: Observación
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-700 mb-4">
                                La utilización de técnicas e instrumentos de observación de manera sistemática y rigurosa es una
                                característica fundamental del proyecto de aula, para favorecer la apropiación experiencial y directa
                                del objeto de estudio.
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>Acercamiento al objeto o sujeto de estudio.</li>
                                <li>Registro sistemático, válido y confiable del comportamiento de un fenómeno o de una conducta.</li>
                                <li>Desarrollo de habilidades de contemplación, curiosidad, reflexión, investigación y visualización.</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>

                <Card className="border-l-4 border-teal-400">
                    <CardHeader>
                        <CardTitle className="text-xl font-semibold text-teal-800">
                            Fase 3: Problematización
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-700 mb-4">
                            La problematización se refiere a la contrastación de la realidad con los conocimientos teóricos existentes. Este
                            proceso conduce a la identificación de problemas, generar o proponer cambios y mejoras.
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 space-y-2">
                            <li>Observar la realidad.</li>
                            <li>Describirla por escrito.</li>
                            <li>Compararla con la teoría científica dominante.</li>
                            <li>Identificar las contradicciones.</li>
                            <li>Plantear problemas.</li>
                        </ul>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-indigo-400">
                    <CardHeader>
                        <CardTitle className="text-xl font-semibold text-indigo-800">
                            Fase 4: Estructuración y ejecución
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-700 mb-4">
                            La planeación y estructuración de actividades contribuye a la activación de información importante previamente
                            adquirida que permite la organización y facilita la comprensión.
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 space-y-2">
                            <li>Qué: Descripción y finalidad.</li>
                            <li>Por qué: Fundamentación.</li>
                            <li>Para qué: Objetivos.</li>
                            <li>Cuánto: Metas.</li>
                            <li>Dónde: Localización física y cobertura espacial.</li>
                            <li>Cómo: Actividades y tareas metodológicas.</li>
                            <li>Cuándo: Cronograma de trabajo.</li>
                            <li>A quiénes: Beneficiarios.</li>
                            <li>Quiénes: Recursos humanos.</li>
                            <li>Con qué: Recursos materiales y financieros.</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}