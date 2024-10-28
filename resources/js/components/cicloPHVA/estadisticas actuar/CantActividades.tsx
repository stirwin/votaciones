// resources/js/components/card_estadisticas/CantActividades.tsx

import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from "recharts";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import axios from "axios";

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
    // Obtener los datos de actividades realizadas por ciclo
    const fetchData = async () => {
      try {
        const response = await axios.get('/api/actividades/realizadasPorCiclo');
        const data = response.data;

        // Mapear los datos asignando los colores correspondientes desde chartConfig
        const formattedData = data.map((item: { ciclo: string; count: number }) => ({
          ...item,
          fill: chartConfig[item.ciclo as keyof typeof chartConfig]?.color || "#8884d8",
        }));

        setChartData(formattedData);
      } catch (error) {
        console.error("Error al obtener actividades realizadas por ciclo:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <Card className="rounded-lg border bg-card text-card-foreground shadow-sm flex flex-col">
      <CardHeader>
        <CardTitle>Actividades Realizadas por Ciclo</CardTitle>
        <CardDescription>Cantidad de actividades completadas en cada ciclo</CardDescription>
      </CardHeader>
      <CardContent className="p-6 pt-0 flex-1 pb-0">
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
            <Bar dataKey="count" radius={8}>
              <LabelList
                dataKey="count"
                position="top"
                offset={10}
                className="fill-foreground"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex items-center p-6 pt-0 flex-col gap-2 text-sm">
        <div className="flex gap-2 font-medium leading-none">
          Total de actividades realizadas por ciclo
        </div>
        <div className="leading-none text-muted-foreground">
          Mostrando las actividades completadas en cada ciclo.
        </div>
      </CardFooter>
    </Card>
  );
}
