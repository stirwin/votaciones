"use client"
import React, { useState } from 'react'
import { ScrollArea } from '../ui/scroll-area'
import { Button } from '../ui/button'
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet'
import { ChevronRight, Menu, ScrollText } from 'lucide-react'
import Content from './content'
import { Link } from '@inertiajs/react'



function Documentacion() {

    const [open, setOpen] = useState(false)
    const [sectionSelected, setSectionSelected] = useState('Generalidades')

    const sections = [
        {
            title: 'Generalidades',
            subsections: [
                {
                    title: 'Generalidades del proyecto de aula',
                    id: 'generalidades-proyecto-aula'
                },
                {
                    title: 'Propósitos del proyecto de aula',
                    id: 'propositos-proyecto-aula'
                },
                {
                    title: 'Articulación del proyecto de aula con el modelo pedagógico (Dinámica pedagógica)',
                    id: 'articulacion-modelo-pedagogico'
                },
                {
                    title: 'Referentes conceptuales del aprendizaje basado en problemas y el constructivismo',
                    id: 'referentes-conceptuales'
                },
            ]
        },
        {
            title: 'Estructura',
            subsections: [
                {
                    title: 'Estructura del proyecto de aula',
                    id: 'estructura-proyecto-aula'
                },
                {
                    title: 'Fases metodológicas del proyecto de aula',
                    id: 'fases-metodologicas'
                },
                {
                    title: 'Fase 1: Contextualización',
                    id: 'fase-1-contextualizacion'
                },
                {
                    title: 'Fase 2: Observación',
                    id: 'fase-2-observacion'
                },
                {
                    title: 'Fase 3: Problematización',
                    id: 'fase-3-problematizacion'
                },
                {
                    title: 'Fase 4: Estructuración y ejecución',
                    id: 'fase-4-estructuracion-ejecucion'
                },
                {
                    title: 'Fase 5: Divulgación de resultados',
                    id: 'fase-5-divulgacion-resultados'
                },
                {
                    title: 'EVALUACIÓN FORMATIVA PARA EL PROYECTO DE AULA.',
                    id: 'evaluacion-formativa'
                }
            ]
        },
        {
            title: 'Articulación',
            subsections: [
                {
                    title: 'Articulación del proyecto de aula con las áreas del conocimiento',
                    id: 'articulacion-areas'
                },
                {
                    title: 'Proyecto de aula y docencia',
                    id: 'proyecto-aula-docencia'
                },
                {
                    title: 'Proyecto de aula e Investigación',
                    id: 'proyecto-aula-investigacion'
                },
            ]
        },
        {
            title: 'Manual usuario',
            subsections: [
                {
                    title: 'Manual de usuario',
                    id: 'manual'
                }
            ]
        }
    ]

    return (
        <div className='flex bg-white text text-gray-900'>

            {/* barra laterar para pantallas grandes */}
            <aside className='hidden md:flex w-64 flex-col border-r border-gray-200 sticky top-20'>
                <div className='flex space-x-3 p-4 border-b border-gray-200'>
                   <ScrollText className="w-6 h-6 text-muted-foreground " /> <h1>Guia</h1> 
                </div>
                <ScrollArea className='flex-grow'>
                    <nav className='p-4'>
                        {sections.map((section, index) => (
                            <Button key={index}
                                variant="ghost"
                                className="w-full justify-start text-sm"
                                onClick={() => setSectionSelected(section.title)}
                            >
                                {section.title}
                            </Button>

                        ))}
                    </nav>
                </ScrollArea>
            </aside>


            {/* contenido principal */}
            <main className='flex-1 overflow-auto'>
                <header className="sticky top-0 z-10 bg-white border-b border-gray-200">
                    <div className='flex items-center justify-between p-4 md:hidden'>

                        <div className='flex items-center space-x-4'>
                            <Sheet open={open} onOpenChange={setOpen}>
                                <SheetTrigger asChild>
                                    <Button
                                        variant={'outline'}
                                        size={'icon'}
                                        className='md:hidden'
                                    >
                                        <Menu className='w-6 h-6' />
                                    </Button>
                                </SheetTrigger>
                                <SheetContent side={'left'} className='w-64 p-0'>
                                    <div className='p-4 border-b border-gray-200'>
                                    Documentación
                                    </div>
                                    <ScrollArea className='flex-grow'>
                                        <nav className="p-4">
                                            {sections.map((section, index) => (
                                                <Button key={index}
                                                    variant="ghost"
                                                    className="w-full justify-start text-sm"

                                                >
                                                    {section.title}
                                                </Button>

                                            ))}
                                        </nav>
                                    </ScrollArea>
                                </SheetContent>
                            </Sheet>
                        </div>
                        <h1>Documentación</h1>
                    </div>
                </header>
                <div className="p-6 max-w-4xl flex-none mx-auto">
                    <Content section={sectionSelected} />
                </div>
            </main>
            
            {/* barra lateral para pantallas grandes */}
            <aside className='hidden lg:block w-64 p-6 border-l border-gray-200 sticky top-20'>
                <h3 className='font-semibold mb-4 text-sm uppercase tracking-wide'>En esta página</h3>
                <nav className='space-y-2'>
                    {sectionSelected && sections.find(section => section.title === sectionSelected)?.subsections.map((subsection, index) => (
                        <Link 
                            key={index} 
                            href={`#${subsection.id}`}
                            className='flex items-center text-sm text-gray-600 hover:text-blue-400 '
                        >
                            <ChevronRight className="h-4 w-4 mr-2 flex-shrink-0" />
                            <span className='truncate'>{subsection.title}</span>
                        </Link>
                    ))}
                </nav>
            </aside>


        </div>
    )
}

export default Documentacion