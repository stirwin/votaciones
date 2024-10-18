import { Document, Packer, Paragraph, TextRun, HeadingLevel, NumberFormat, UnderlineType } from 'docx'
import { saveAs } from 'file-saver'
import { Button } from "@/components/ui/button"
import { Download } from 'lucide-react'


// Definición de las propiedades que acepta el componente WordDownloader
type WordDownloaderProps = {
    text: string;
}

// Componente WordDownloader que genera y descarga un documento Word basado en el texto proporcionado
export default function WordDownloader({ text }: WordDownloaderProps) {

    // Función que maneja la descarga del documento
    const handleDownload = () => {

        // Crear un nuevo documento con las secciones y elementos generados a partir del texto
        const doc = new Document({
            sections: [{
                properties: {},
                children: parseTextToDocxElements(text),
            }],
        });

        // Convertir el documento a un blob y descargarlo usando file-saver
        Packer.toBlob(doc).then(blob => {
            saveAs(blob, "Document.docx");
        });
    }

    // Función que convierte el texto en elementos de docx
    const parseTextToDocxElements = (text: string) => {
        const lines = text.split('\n');
        const elements: Paragraph[] = [];
        let currentList: Paragraph[] = [];
        let isNumberedList = false;
        let listCounter = 1;

        // Procesar cada línea del texto
        lines.forEach((line, index) => {

            if (line.startsWith('# ')) {
                // Si la línea comienza con '# ', se agrega un párrafo con el texto como un encabezado de nivel 1
                elements.push(new Paragraph({
                    text: line.substring(2),
                    heading: HeadingLevel.HEADING_1
                }));

            } else if (line.startsWith('## ')) {
                // Si la línea comienza con '## ', se agrega un párrafo con el texto como un encabezado de nivel 2
                elements.push(new Paragraph({
                    text: line.substring(3),
                    heading: HeadingLevel.HEADING_2
                }));

            } else if (line.startsWith('**1.** ') || (isNumberedList && line.match(/^\*\*\d+\.\*\* /))) {
                // Si la línea comienza con '**1.** ' o es una línea de una lista numerada, se agrega un párrafo con el texto como un elemento de lista numerada
                isNumberedList = true;
                const textContent = line.replace(/^\*\*\d+\.\*\* /, '');
                currentList.push(new Paragraph({
                    children: [new TextRun(textContent)],
                    numbering: {
                        reference: 'myNumbering',
                        level: 0,
                        instance: listCounter++
                    }
                }));

            } else if (line.startsWith('* ')) {
                // Si la línea comienza con '* ', se agrega un párrafo con el texto como un elemento de lista con viñetas
                const textContent = line.substring(2);
                const runs = textContent.split(/(\*[^*]+\*)/).map(part => {
                    if (part.startsWith('*') && part.endsWith('*')) {
                        return new TextRun({
                            text: part.slice(1, -1),
                            bold: true
                        });
                    }
                    return new TextRun(part);
                });

                currentList.push(new Paragraph({
                    children: runs,
                    bullet: {
                        level: 0
                    }
                }));

            } else {
                // Si la línea no es un encabezado ni un elemento de lista, se agrega un párrafo con el texto normal
                if (currentList.length > 0) {
                    elements.push(...currentList);
                    currentList = [];
                    isNumberedList = false;
                    listCounter = 1;
                }
                const runs = line.split(/(\*\*[^*]+\*\*)/).map(part => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                        return new TextRun({
                            text: part.slice(2, -2),
                            bold: true
                        });
                    }
                    return new TextRun(part);
                });
                elements.push(new Paragraph({
                    children: runs
                }));
            }
        });

        // Agregar la lista actual si no está vacía
        if (currentList.length > 0) {
            elements.push(...currentList);
        }

        return elements;
    }

    return (
        <Button className='flex items-center justify-center gap-3 bg-blue-500' onClick={handleDownload}>
              <Download className="h-4 w-4" />
            Descargar 
        </Button>
    )
}