"use client";

import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from "recharts";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { getActividadesPorCiclo } from "@/app/actions/ciclo/route"; // Importa la función del servidor

export function CantActividades() {
  const [chartData, setChartData] = useState<{ ciclo: string; count: number; fill: string }[]>([]);

  const chartConfig = {
    PLANEAR: {
      label: "Planear",
      color: "hsl(8, 94%, 86%)", // "#FCB3AD"
    },
    HACER: {
      label: "Hacer",
      color: "hsl(241, 71%, 90%)", // "#C6C7F8"
    },
    VERIFICAR: {
      label: "Verificar",
      color: "hsl(204, 56%, 90%)", // "#C9DCF2"
    },
    ACTUAR: {
      label: "Actuar",
      color: "hsl(134, 71%, 88%)", // "#CFF7D3"
    },
  } satisfies ChartConfig;

  useEffect(() => {
    // Obtener los datos de actividades por ciclo y asignar el color a cada ciclo
    const fetchData = async () => {
      const data = await getActividadesPorCiclo();

      // Mapear los datos asignando los colores correspondientes desde chartConfig
      const formattedData = data.map((item) => ({
        ...item,
        fill: chartConfig[item.ciclo as keyof typeof chartConfig]?.color || "#8884d8", // Asignar color o un valor por defecto
      }));

      setChartData(formattedData);
    };

    fetchData();
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Actividades por Ciclo</CardTitle>
        <CardDescription>Distribución de actividades en cada ciclo</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={chartData} margin={{ top: 20 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="ciclo"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => chartConfig[value as keyof typeof chartConfig]?.label}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Bar dataKey="count"  radius={8}>
              {/* Agregamos LabelList para mostrar el número de actividades encima de cada barra */}
              <LabelList
                dataKey="count" // El valor que quieres mostrar
                position="top" // La posición de los labels (encima de las barras)
                offset={10} // Un pequeño offset para separarlo de la barra
                className="fill-foreground"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 font-medium leading-none">
          Total de actividades por ciclo
        </div>
        <div className="leading-none text-muted-foreground">
          Mostrando las actividades registradas en cada ciclo.
        </div>
      </CardFooter>
    </Card>
  );
}
