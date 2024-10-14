"use server"
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { BellPlus } from "lucide";



interface actividad {
  id: number;
  nombre: string;
  descripcion: string | null;
  ciclo: ciclo;
  responsables: string | null;
  archivo: string | null;
  cronograma_id: number | null;
}

interface cronograma {
  actividad: actividad | null;
  id: number;
  nombre: string | null;
  descripcion: string | null;
  fecha_inicio: Date | null;
  fecha_fin: Date | null;
}

export async function Alerts() {
  // Obtén los cronogramas próximos a vencer desde el servidor
  const today = new Date();

  const cronogramas = await prisma.cronograma.findMany({
        where: {
            fecha_fin: {
                gte: today,
            },
        },
        include: {
            actividad: true,
        },
        orderBy: {
            fecha_fin: "asc",
        },
        take: 5, // Limita la cantidad de cronogramas a 5
    });

  // Filtrar los cronogramas que tienen una fecha de fin válida (no nula)
   const validCronogramas = cronogramas.filter(cronograma => cronograma.fecha_fin !== null);

   // Ordena los cronogramas por fecha de vencimiento y limita a 5
   const sortedCronogramas = validCronogramas
     .sort((a, b) => {
       const dateA = new Date(a.fecha_fin as Date).getTime();
       const dateB = new Date(b.fecha_fin as Date).getTime();
       return dateA - dateB;
     })
     .slice(0, 5);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size={"icon"} className="text-muted-foreground">
          <BellPlus />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Cronogramas Próximos a Vencer</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {sortedCronogramas.length > 0 ? (
          sortedCronogramas.map((cronograma) => (
            <DropdownMenuItem key={cronograma.id}>
              <div className="mb-2">
                <p className="font-medium">{cronograma.actividad?.nombre || cronograma.nombre}</p>
                <p className="text-xs text-muted-foreground">
                
                  Vence el: <span className="bg-red-100 text-red-800 text-xs font-medium me-2 px-1.5 py-0.5 rounded border border-red-400">{new Date(cronograma.fecha_fin as Date).toLocaleDateString()}</span>

                </p>
              </div>
            </DropdownMenuItem>
          ))
        ) : (
          <DropdownMenuItem disabled>No hay cronogramas próximos a vencer</DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
