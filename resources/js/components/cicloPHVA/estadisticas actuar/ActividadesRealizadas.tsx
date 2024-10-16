"use client";

import React, { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";
import { Label, Pie, PieChart } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { getActividadesRealizadasPorCiclo } from "@/app/actions/ciclo/route"; // Importa la acción del servidor

// Configuración de los ciclos y sus colores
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


export function ActividadesRealizadas() {
  const [chartData, setChartData] = useState<{ name: string; value: number; fill: string }[]>([]);

  useEffect(() => {
    // Obtener las actividades realizadas por ciclo
    const fetchData = async () => {
      const data = await getActividadesRealizadasPorCiclo();

      const processedData = data.map((item) => ({
        name: chartConfig[item.ciclo as keyof typeof chartConfig].label,
        value: item.realizadas,
        fill: chartConfig[item.ciclo as keyof typeof chartConfig].color, // Usar color de ciclo
      }));

      setChartData(processedData);
    };

    fetchData();
  }, []);

  const totalRealizadas = chartData.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Actividades Realizadas por Ciclo</CardTitle>
        <CardDescription>Ciclos del Plan PHVA</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={80}
              strokeWidth={5}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {totalRealizadas.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Realizadas
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 font-medium leading-none">
          Progreso de actividades completadas <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Mostrando actividades completadas por ciclo.
        </div>
      </CardFooter>
    </Card>
  );
}
