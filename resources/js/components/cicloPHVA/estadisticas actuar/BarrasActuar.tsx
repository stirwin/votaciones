// resources/js/Pages/CicloPHVA/Actuar/BarrasActuar.jsx

import React, { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, LabelList, Rectangle, XAxis } from "recharts";
import axios from 'axios';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const chartConfig = {
  PLANEAR: { label: "Planear", color: "#FCB3AD" },
  HACER: { label: "Hacer", color: "#C6C7F8" },
  VERIFICAR: { label: "Verificar", color: "#C9DCF2" },
  ACTUAR: { label: "Actuar", color: "#CFF7D3" },
};

export default function BarrasActuar() {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('/api/actuar/progress');
        const progress = response.data;

        const formattedData = Object.keys(progress).map((key) => ({
          ciclo: key,
          completionRate: progress[key].completionRate,
          fill: chartConfig[key].color,
        }));

        setChartData(formattedData);
      } catch (error) {
        console.error("Error al obtener el progreso de los ciclos:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <Card className="rounded-lg border bg-card text-card-foreground shadow-sm flex flex-col">
      <CardHeader>
        <CardTitle>Progreso por Ciclo</CardTitle>
        <CardDescription>Porcentaje de completitud de cada ciclo</CardDescription>
      </CardHeader>
      <CardContent className="p-6 pt-0 flex-1 pb-0">
        <ChartContainer config={chartConfig}>
          <BarChart width={400} height={300} data={chartData} margin={{ top: 20 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="ciclo"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => chartConfig[value]?.label}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Bar
              dataKey="completionRate"
              radius={8}
              shape={(props) => (
                <Rectangle {...props} fill={props.fill} />
              )}
            >
              <LabelList
                dataKey="completionRate"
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
          Completitud de actividades <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Mostrando el porcentaje de completitud de cada ciclo
        </div>
      </CardFooter>
    </Card>
  );
}
