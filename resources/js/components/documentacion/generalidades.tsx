import { Info } from 'lucide-react'
import React from 'react'
import { Card, CardContent } from '../ui/card'

export default function Generalidades() {
    return (
        <>
            <h1 className="text-4xl font-bold mb-6" id='generalidades-proyecto-aula'>Generalidades de proyecto de aula</h1>
            <div className="prose max-w-none">
                <p className="lead">
                    El proyecto de aula es la estrategia pedagógica curricular más
                    significativa del Tecnológico Comfenalco, porque dinamiza el
                    carácter interdisciplinario, investigativo, participativo y
                    contextualizado del Modelo Pedagógico.
                </p>

                <div>
                    <h2 className="text-2xl font-semibold mt-8 mb-4">Fundamentos</h2>
                    <p>Está fundamentado en el
                        Aprendizaje basado en problemas, aprendizaje autónomo y
                        significativo, así como, el trabajo colaborativo y cooperativo.</p>
                </div>

                <div>
                    <h2 className="text-2xl font-semibold mt-8 mb-4">Metodología</h2>
                    <p>En esta estrategia los estudiantes y docentes proponen
                        soluciones a problemas del contexto utilizando la investigación
                        formativa, a través de tutorías individuales y colectivas.</p>
                </div>

                <div>
                    <h2 className="text-2xl font-semibold mt-8 mb-4">Beneficios</h2>
                    <p>Permite el desarrollo de competencias y saberes en los estudiantes
                        desde las distintas asignaturas del currículo, posibilitando la
                        formación integral y la investigación formativa (PEI, 2021).</p>
                </div>

                <div className="my-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                    <div className="flex items-center">
                        <Info className="h-6 w-6 text-blue-500 mr-2" />
                        <strong>Nota:</strong>
                    </div>
                    <p className="mt-2">
                        El proyecto de aula es una estrategia fundamental en el proceso de aprendizaje y desarrollo de competencias en el Tecnológico Comfenalco.
                    </p>
                </div>

                <h2 className="text-2xl font-semibold mt-8 mb-4" id='propositos-proyecto-aula'>Propósitos del proyecto de aula</h2>
                <p>
                    El proyecto de aula es una estrategia integral que fomenta el aprendizaje significativo, el desarrollo de competencias y la investigación formativa, alineándose con los principios del modelo pedagógico del Tecnológico Comfenalco.
                </p>
                <div className="grid md:grid-cols-2 gap-4 my-6">
                    <Card>
                        <CardContent className="p-4">
                            <h3 className="text-lg font-semibold mb-2">Investigativo</h3>
                            <p>Promover la investigación formativa.</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <h3 className="text-lg font-semibold mb-2">Participativo</h3>
                            <p>Fomentar el trabajo colaborativo y participativo entre
                                docentes y estudiantes.</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <h3 className="text-lg font-semibold mb-2">Contextualizado</h3>
                            <p>Resolver problemas contextualizados dando respuestas a
                                realidades determinadas.</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <h3 className="text-lg font-semibold mb-2">Aprendizaje Significativo</h3>
                            <p>Pasar de un aprendizaje convencional a un aprendizaje significativo.</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <h3 className="text-lg font-semibold mb-2">Desarrollo de Competencias</h3>
                            <p>Desarrollar competencias específicas y genéricas.</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <h3 className="text-lg font-semibold mb-2">Seguimiento y Evaluación</h3>
                            <p>Asegurar el seguimiento y evaluación de los resultados de aprendizaje.</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <h3 className="text-lg font-semibold mb-2">Integralidad del Currículo</h3>
                            <p>Garantizar la integralidad del currículo.</p>
                        </CardContent>
                    </Card>
                </div>

                <h2 className="text-2xl font-semibold mt-8 mb-4" id='articulacion-modelo-pedagogico'>Articulación del proyecto de aula </h2>

                <p>En la práctica, el currículo se operacionaliza a partir de la
                    integración del modelo pedagógico y el proyecto de aula.</p>

                <div className="grid md:grid-cols-2 gap-4 my-6">
                    <Card>
                        <CardContent className="p-6">
                            <p>El componente investigativo en el modelo significa que las
                                lógicas para el descubrimiento de las ciencias y las
                                disciplinas se enmarcan desde un método científico que
                                orienta, didáctica y pedagógicamente, la enseñanza problémica
                                y la práctica tanto de docentes como de estudiantes en su
                                relación con el saber. La pregunta es el eje central en las
                                sesiones de clase y las actividades de formación circulan en
                                función a la solución de problemas.</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <p>Lo contextualizado implica que los problemas específicos del
                                entorno se constituyen como el centro de la discusión
                                académica. Dichos problemas se plantean para ser resueltos
                                colectivamente en el espacio de formación a partir de procesos
                                de investigación formativa articulados a las competencias de
                                formación profesional y a los resultados de aprendizajes
                                esperados del estudiante. En este orden de ideas, el contexto
                                permite que la realidad se convierta en objeto de estudio.</p>
                        </CardContent>
                    </Card>
                </div>
                <p>La interdisciplinariedad se entiende como el escenario donde
                    convergen los diferentes saberes y conocimientos provenientes de
                    diferentes campos disciplinares a partir de un núcleo problémico
                    o temático que orientan la resolución de problemas en cada
                    semestre de formación.</p>

                <h2 className="text-2xl font-semibold mt-8 mb-4" id='referentes-conceptuales'>Referentes conceptuales del aprendizaje basado en problemas y el
                    constructivismo</h2>
                <p>
                    El modelo pedagógico se desarrolla en coherencia con propuestas
                    pedagógicas socio constructivistas, aprendizaje mediado y
                    contextualizado, enmarcadas en teorías de aprendizaje social y
                    cognitivo que privilegian la relación entre los sujetos envueltos
                    en el proceso de formación.
                </p>
            </div >

        </>
    )
}
