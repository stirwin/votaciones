"use client";

import React, { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Rectangle, XAxis } from "recharts";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { GetCycleProgress } from "@/app/actions/ciclo/route"; // Importa la acción del servidor

export const description = "A bar chart with an active bar";

// Configuración de la gráfica
const chartConfig = {
  completionRate: {
    label: "Completion Rate",
  },
  PLANEAR: {
    label: "Planear",
    color: "hsl(145, 63%, 49%)",
  },
  HACER: {
    label: "Hacer",
    color: "hsl(var(--chart-2))",
  },
  VERIFICAR: {
    label: "Verificar",
    color: "hsl(var(--chart-3))",
  },
  ACTUAR: {
    label: "Actuar",
    color: "hsl(var(--chart-4))",
  },
} satisfies ChartConfig;

export function BarrasActuar() {
  const [chartData, setChartData] = useState<{ ciclo: string; completionRate: number; fill: string }[]>([]);

  // Obtener los datos del progreso del ciclo y formatearlos para la gráfica
  useEffect(() => {
    const fetchData = async () => {
      const progress = await GetCycleProgress();
      const formattedData = [
        { ciclo: "PLANEAR", completionRate: progress.PLANEAR.completionRate, fill: "#FCB3AD" },
        { ciclo: "HACER", completionRate: progress.HACER.completionRate, fill: "#C6C7F8" },
        { ciclo: "VERIFICAR", completionRate: progress.VERIFICAR.completionRate, fill: "#C9DCF2" },
        { ciclo: "ACTUAR", completionRate: progress.ACTUAR.completionRate, fill: "#CFF7D3" },
      ];
      setChartData(formattedData);
    };

    fetchData();
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Progreso por Ciclo</CardTitle>
        <CardDescription>Porcentaje de completitud de cada ciclo</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="ciclo"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => chartConfig[value as keyof typeof chartConfig]?.label}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar
              dataKey="completionRate"
              strokeWidth={2}
              radius={8}
              activeIndex={2}
              activeBar={({ ...props }) => {
                return (
                  <Rectangle
                    {...props}
                    fillOpacity={0.8}
                    stroke={props.payload.fill}
                    strokeDasharray={4}
                    strokeDashoffset={4}
                  />
                );
              }}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 font-medium leading-none">
          Completitud de actividades <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Mostrando el porcentaje de completitud de cada ciclo
        </div>
      </CardFooter>
    </Card>
  );
}
