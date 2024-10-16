"use client";

import React, { useState, useEffect } from "react";
import { TrendingUp } from "lucide-react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis, LineProps, LabelList } from "recharts";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { getActividadesPorMes } from "@/app/actions/ciclo/route"; // Importa la acción del servidor

export function CanActividadesMes() {
  const [chartData, setChartData] = useState<{ month: string; count: number }[]>([]);

  useEffect(() => {
    // Obtener los datos de actividades por mes
    const fetchData = async () => {
      const data = await getActividadesPorMes();
      setChartData(data);
    };

    fetchData();
  }, []);

  const chartConfig = {
    count: {
      label: "Total Actividades",
      color: "hsl(var(--chart-1))",
    },
  } satisfies ChartConfig;

  return (
    <Card className="h-96">
      <CardHeader>
        <CardTitle>Actividades Agregadas por Mes</CardTitle>
        <CardDescription>Agosto - Diciembre 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer className="h-48 w-full" config={chartConfig}>
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 20,
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Line
              dataKey="count"
              type="monotone"
              stroke="#2a9d90"
              strokeWidth={2}
              dot={{
                fill: "#2a9d90",
              }}
              activeDot={{
                r: 6,
              }}
            >
                <LabelList
                dataKey="count"
                position="top"
                offset={12}
                className="fill-foreground"
                fontSize={12}
              />
            </Line>

          </LineChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 font-medium leading-none">
          Tendencia positiva de actividades <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Mostrando actividades de agosto a diciembre
        </div>
      </CardFooter>
    </Card>
  );
}
