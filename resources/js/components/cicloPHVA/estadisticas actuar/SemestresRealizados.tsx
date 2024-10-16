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
import { GetHacerProgress } from "@/app/actions/ciclo/route"; // Importa la función del servidor

export function SemestresRealizados() {
  const [chartData, setChartData] = useState<{ name: string; value: number; fill: string }[]>([]);
  const [totalSemesters, setTotalSemesters] = useState(0);

  useEffect(() => {
    const fetchProgressData = async () => {
      const { totalSemesters, completedSemesters, remainingSemesters } = await GetHacerProgress();
      
      setChartData([
        { name: "Realizados", value: completedSemesters, fill: "#CFF7D3" },
        { name: "Faltantes", value: remainingSemesters, fill: "#C9DCF2" },
      ]);

      setTotalSemesters(totalSemesters);
    };

    fetchProgressData();
  }, []);
   // Configuración del gráfico (definir colores y etiquetas)
   const chartConfig: ChartConfig = {
    visitors: {
      label: "Semestres",
      color: "var(--chart-color)",
    },
    realizados: {
      label: "Realizados",
      color: "var(--color-completed)",
    },
    faltantes: {
      label: "Faltantes",
      color: "var(--color-remaining)",
    },
  };

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Progreso del Ciclo HACER</CardTitle>
        <CardDescription>Semestres completados vs faltantes</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          className="mx-auto aspect-square max-h-[250px]"
          config={chartConfig}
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
                          {totalSemesters.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Semestres Totales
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
          Progreso del ciclo HACER <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Mostrando semestres completados y faltantes.
        </div>
      </CardFooter>
    </Card>
  );
}
