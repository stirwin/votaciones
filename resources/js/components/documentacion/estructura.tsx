import React from "react";

export default function Estructura() {
    return (
        <>
            <div className="bg-gradient-to-b from-blue-50 to-green-50 px-6 py-12 space-y-12 transition-opacity duration-500 ease-in">
                <h1
                    className="text-5xl font-bold mb-8 text-gray-800 border-b-4 border-blue-600 pb-4"
                    id="generalidades-proyecto-aula"
                >
                    Estructura de proyecto de aula
                </h1>

                <div className="pb-6 transition-colors duration-300 hover:bg-blue-100 hover:shadow-md hover:border-l-4 hover:border-blue-500 rounded-lg p-6">
                    <h2 className="text-3xl font-semibold text-blue-800 mt-6 mb-4">
                        Núcleos problémicos: Definición y diseño
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        El núcleo problémico es el eje que dinamiza la
                        apropiación y construcción de conocimientos por parte
                        del estudiante sobre saberes específicos en función de
                        la solución de problemáticas disciplinares y del
                        contexto. Esto posibilita su rol participativo, activo y
                        autónomo, favoreciendo el desarrollo de habilidades de
                        pensamiento crítico, reflexivo y propositivo.
                    </p>
                </div>

                <div className="py-6 transition-colors duration-300 hover:bg-purple-100 hover:shadow-md hover:border-l-4 hover:border-purple-500 rounded-lg p-6">
                    <h2 className="text-3xl font-semibold text-purple-800 mb-4">
                        Aspectos a considerar para la definición de núcleos
                        problémicos
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        Revisión en el documento maestro del programa, análisis
                        de tendencias relacionadas con el perfil y las
                        competencias, análisis de problemas del contexto,
                        definición de núcleos problémicos considerando los
                        semestres y asignaturas que convergen en la solución del
                        problema.
                    </p>
                </div>

                <div className="py-6 transition-colors duration-300 hover:bg-green-100 hover:shadow-md hover:border-l-4 hover:border-green-500 rounded-lg p-6">
                    <h2 className="text-3xl font-semibold text-green-800 mb-4">
                        Fases metodológicas del proyecto de aula
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        Para el desarrollo de la estrategia es necesario la
                        identificación de las fases que deben completar los
                        estudiantes en su formación, con el fin de desarrollar
                        habilidades del pensamiento que favorecen competencias
                        investigativas. Cada programa académico es autónomo en
                        desarrollar las fases de manera gradual de acuerdo al
                        plan de formación, perfil ocupacional y los núcleos
                        problémicos.
                    </p>
                </div>

                {/* Contenedor de las fases 1 y 2 */}
                <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-1/2 py-6 transition-colors duration-300 hover:bg-yellow-100 hover:shadow-md hover:border-l-4 hover:border-yellow-500 rounded-lg p-6">
                        <h2 className="text-3xl font-semibold text-yellow-800 mb-4">
                            Fase 1: Contextualización
                        </h2>
                        <p className="text-gray-700 leading-relaxed">
                            En esta fase, es fundamental profundizar en los
                            términos "contexto" y "concepto" para establecer una
                            base sólida de conocimientos en los proyectos de
                            aula. Al combinar el concepto teórico con el
                            análisis del entorno, se fortalece la conexión entre
                            la teoría y la práctica.
                        </p>
                        <ul className="list-disc pl-6 mt-4 text-gray-700">
                            <li>
                                Contexto: Entorno físico o situacional, ya sea
                                político, histórico, cultural o de cualquier
                                otra índole.
                            </li>
                            <li>
                                Concepto: Idea que se concibe o forma en el
                                entendimiento.
                            </li>
                            <li>
                                Marco de investigación: Objeto de estudio,
                                conceptos de estudio, sujeto de estudio,
                                contexto de estudio.
                            </li>
                        </ul>
                    </div>

                    <div className="w-full md:w-1/2 py-6 transition-colors duration-300 hover:bg-red-100 hover:shadow-md hover:border-l-4 hover:border-red-500 rounded-lg p-6">
                        <h2 className="text-3xl font-semibold text-red-800 mb-4">
                            Fase 2: Observación
                        </h2>
                        <p className="text-gray-700 leading-relaxed">
                            La utilización de técnicas e instrumentos de
                            observación de manera sistemática y rigurosa es una
                            característica fundamental del proyecto de aula,
                            para favorecer la apropiación experiencial y directa
                            del objeto de estudio.
                        </p>
                        <ul className="list-disc pl-6 mt-4 text-gray-700">
                            <li>Acercamiento al objeto o sujeto de estudio.</li>
                            <li>
                                Registro sistemático, válido y confiable del
                                comportamiento de un fenómeno o de una conducta.
                            </li>
                            <li>
                                Desarrollo de habilidades de contemplación,
                                curiosidad, reflexión, investigación y
                                visualización.
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="py-6 transition-colors duration-300 hover:bg-teal-100 hover:shadow-md hover:border-l-4 hover:border-teal-500 rounded-lg p-6">
                    <h2 className="text-3xl font-semibold text-teal-800 mb-4">
                        Fase 3: Problematización
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        La problematización se refiere a la contrastación de la
                        realidad con los conocimientos teóricos existentes. Este
                        proceso conduce a la identificación de problemas,
                        generar o proponer cambios y mejoras.
                    </p>
                    <ul className="list-disc pl-6 mt-4 text-gray-700">
                        <li>Observar la realidad.</li>
                        <li>Describirla por escrito.</li>
                        <li>Compararla con la teoría científica dominante.</li>
                        <li>Identificar las contradicciones.</li>
                        <li>Plantear problemas.</li>
                    </ul>
                </div>

                <div className="py-6 transition-colors duration-300 hover:bg-indigo-100 hover:shadow-md hover:border-l-4 hover:border-indigo-500 rounded-lg p-6">
                    <h2 className="text-3xl font-semibold text-indigo-800 mb-4">
                        Fase 4: Estructuración y ejecución
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        La planeación y estructuración de actividades contribuye
                        a la activación de información importante previamente
                        adquirida que permite la organización y facilita la
                        comprensión.
                    </p>
                    <ul className="list-disc pl-6 mt-4 text-gray-700">
                        <li>Qué: Descripción y finalidad.</li>
                        <li>Por qué: Fundamentación.</li>
                        <li>Para qué: Objetivos.</li>
                        <li>Cuánto: Metas.</li>
                        <li>
                            Dónde: Localización física y cobertura espacial.
                        </li>
                        <li>Cómo: Actividades y tareas metodológicas.</li>
                        <li>Cuándo: Cronograma de trabajo.</li>
                        <li>A quiénes: Beneficiarios.</li>
                        <li>Quiénes: Recursos humanos.</li>
                        <li>Con qué: Recursos materiales y financieros.</li>
                    </ul>
                </div>
            </div>
        </>
    );
}
