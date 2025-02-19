import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CalendarIcon, CheckCircleIcon, ClipboardListIcon, RefreshCwIcon, BarChartIcon, BookOpenIcon } from 'lucide-react';

export default function Manualusuario() {
  return (
    <div className="bg-white min-h-screen p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 border-b-2 border-gray-200 pb-4">Manual de Usuario</h1>
      
      <section className="mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-xl font-semibold text-gray-800">
              <BookOpenIcon className="mr-2 h-5 w-5 text-blue-600" />
              Introducción
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 leading-relaxed mb-4">
              Este software ha sido desarrollado para la gestión del proyecto de aula a través del ciclo PHVA. La herramienta permite administrar las actividades, controlar tiempos y monitorear el avance de cada etapa de forma intuitiva, facilitando la planificación y el seguimiento del proyecto.
            </p>
            <p className="text-gray-600 leading-relaxed">
              En la parte superior se encuentra un icono de calendario que indica la etapa actual del ciclo, mientras que, mediante un select, el usuario puede acceder a los diferentes programas asignados y gestionar las actividades correspondientes.
            </p>
          </CardContent>
        </Card>
      </section>
      
      <Separator className="my-8" />
      
      <section className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-xl font-semibold text-gray-800">
              <ClipboardListIcon className="mr-2 h-5 w-5 text-blue-600" />
              Gestión de Programas y Actividades
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 leading-relaxed mb-4">
              Al ingresar, el sistema carga los programas que tiene asignados el usuario. Cada uno se visualiza a través de un <strong>select</strong> en el que el usuario debe elegir el programa en el que desea trabajar. Esta selección determina el conjunto de actividades que se desplegarán, permitiendo así una gestión focalizada y ordenada.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Además, se incluyen tarjetas de estadísticas que muestran, en tiempo real, el progreso de cada actividad, ofreciendo una visión global del avance en el proyecto.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-xl font-semibold text-gray-800">
              <CheckCircleIcon className="mr-2 h-5 w-5 text-green-600" />
              Ciclo Planear
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 leading-relaxed mb-4">
              En el ciclo <strong>Planear</strong>, se despliega una ventana emergente que contiene una serie de actividades planeadas. Desde allí, el usuario puede:
            </p>
            <ul className="list-disc list-inside text-gray-600 leading-relaxed mb-4">
              <li>Adjuntar documentos relevantes para cada actividad.</li>
              <li>Marcar las tareas como realizadas mediante un botón de confirmación (check).</li>
              <li>Visualizar el progreso en las tarjetas estadísticas integradas en la interfaz.</li>
            </ul>
            <p className="text-gray-600 leading-relaxed">
              Esta etapa es clave para asegurar que la planificación se ejecute de manera ordenada, estableciendo las bases para el desarrollo del proyecto.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-xl font-semibold text-gray-800">
              <RefreshCwIcon className="mr-2 h-5 w-5 text-yellow-600" />
              Ciclo Hacer
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 leading-relaxed mb-4">
              Durante el ciclo <strong>Hacer</strong> se presenta una vista completa de todas las actividades asignadas, junto con un <strong>select</strong> para elegir el programa específico. Al hacer clic en una actividad, el usuario es redirigido a un formulario o página de detalle en el que se muestra el semestre correspondiente y se brinda información adicional sobre la misma.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Esta fase está orientada a la ejecución, garantizando que las actividades se realicen conforme a lo planificado.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-xl font-semibold text-gray-800">
              <BarChartIcon className="mr-2 h-5 w-5 text-purple-600" />
              Ciclo Verificar y Actuar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 leading-relaxed mb-4">
              Una vez concluido el semestre, se activa la fase de <strong>Verificar</strong>, en la cual se revisa que todas las actividades hayan sido completadas. Seguidamente, en el ciclo <strong>Actuar</strong>, el sistema recopila los datos ingresados y utiliza inteligencia artificial para generar un informe de mejoras.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Este informe descargable proporciona un análisis detallado, permitiendo al usuario identificar áreas de oportunidad y optimizar futuras ejecuciones del proyecto.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-xl font-semibold text-gray-800">
              <CalendarIcon className="mr-2 h-5 w-5 text-red-600" />
              Cronograma
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 leading-relaxed mb-4">
              El cronograma es una herramienta vital para la organización del proyecto. Permite al usuario agendar actividades específicas para cada programa, asignando fechas y horarios detallados para el desarrollo de cada tarea.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Esta funcionalidad asegura la coordinación y evita solapamientos, garantizando que todas las actividades se realicen en el tiempo y forma establecidos.
            </p>
          </CardContent>
        </Card>
      </section>
      
      <Separator className="my-8" />
      
      <section className="mt-8">
        <Card className="bg-blue-50 border-l-4 border-blue-400">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-blue-800">Resumen y Conclusiones</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 leading-relaxed">
              Este aplicativo ha sido diseñado para brindar una solución integral en la gestión del proyecto de aula, abarcando desde la planificación hasta la ejecución y verificación de las actividades. Su estructura basada en el ciclo PHVA, combinada con herramientas de inteligencia artificial, permite optimizar procesos y facilitar la toma de decisiones para la mejora continua.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}