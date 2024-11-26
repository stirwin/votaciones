import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Articulacion() {
    return (
        <div className="bg-white min-h-screen p-6">
            <h1 className="text-4xl font-bold mb-8 text-gray-800 border-b-2 border-blue-200 pb-4">
                Articulación del proyecto de aula
            </h1>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-2xl font-semibold text-blue-800">
                            Evaluación Formativa para el Proyecto de Aula
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-700">
                            El seguimiento, valoración y evaluación del proyecto de aula se realiza a través de espacios concertados de
                            tutorías individuales y colectivas con los grupos de trabajo que desarrollan la actividad.
                        </p>
                    </CardContent>
                </Card>

                <div className="relative w-full ">
                    <img
                        src="/picture/a1.png"
                        alt="Descripción de la imagen"
                        className="rounded-lg"
                    />
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-2xl font-semibold text-pink-800">
                            Proceso de Evaluación
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-700">
                            Al finalizar, se realiza una presentación general de los resultados. Durante este evento se evidencia el logro de
                            las competencias específicas y genéricas de las asignaturas que integran el proyecto de aula.
                        </p>
                    </CardContent>
                </Card>

                <Card className="bg-green-50">
                    <CardHeader>
                        <CardTitle className="text-2xl font-semibold text-green-800">
                            Articulación del Proyecto de Aula con las Funciones Sustantivas y Otras Unidades Académicas
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                            <div className="flex-1">
                                <p className="text-gray-700">
                                    La figura X presenta la interacción permanente entre la investigación, la docencia y la proyección social
                                    dentro del proyecto de aula, entendiendo que es en su interior donde se concretan actividades
                                    sustantivas de la práctica académica institucional.
                                </p>
                            </div>
                            <div className="relative w-full md:w-1/2 h-64">
                                <img
                                    src="/picture/a2.jpg"
                                    alt="Descripción de la imagen"
                                    className="rounded-lg"
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Separator className="my-8" />

                <div className="grid md:grid-cols-2 gap-6">
                    <Card className="bg-yellow-50">
                        <CardHeader>
                            <CardTitle className="text-2xl font-semibold text-yellow-800">
                                Proyecto de aula y docencia
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-700 mb-4">
                                Las asignaturas de un respectivo semestre académico se conectan entre sí a través de los núcleos
                                problémicos previamente construidos en el plan de estudios. Estos núcleos se crean considerando tres
                                elementos clave:
                            </p>
                            <ul className="list-disc pl-5 text-gray-700 space-y-2">
                                <li>Las situaciones específicas del contexto real y disciplinario</li>
                                <li>Las competencias previas de los estudiantes</li>
                                <li>Las metas de formación del programa, que se reflejan en el desarrollo de competencias genéricas y específicas</li>
                            </ul>
                        </CardContent>
                    </Card>

                    <Card className="bg-purple-50">
                        <CardHeader>
                            <CardTitle className="text-2xl font-semibold text-purple-800">
                                Proyecto de aula e Investigación
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-700 mb-4">
                                El diálogo constante entre la investigación y la docencia es esencial para vincular el método
                                científico con los procesos de enseñanza-aprendizaje. Esta sinergia se convierte en una estrategia
                                pedagógica fundamental para comprender los conocimientos disciplinarios y profesionales desde una base científica.
                            </p>
                            <ul className="list-disc pl-5 text-gray-700 space-y-2">
                                <li>Busca aplicar estos conocimientos en entornos reales, beneficiando así tanto la formación de los estudiantes como la generación de conocimiento y el avance tecnológico.</li>
                                <li>La investigación transforma el conocimiento y los procesos formativos en objetos que requieren una reflexión activa y una intervención continua por parte de todos los involucrados en el acto pedagógico.</li>
                                <li>La institución promueve una pedagogía donde la investigación se convierte en una parte integral del proceso de aprendizaje y enseñanza.</li>
                                <li>Esto implica una reconfiguración de la práctica docente y una consolidación de la cultura de investigación e innovación.</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}