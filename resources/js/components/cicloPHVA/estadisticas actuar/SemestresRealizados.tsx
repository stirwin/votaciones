// resources/js/components/card_estadisticas/SemestresRealizados.tsx

import React, { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";
import { Pie, PieChart, Tooltip, Cell, Label } from "recharts";
import axios from 'axios';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const COLORS = ["#CFF7D3", "#C9DCF2"]; // Colores para 'Realizados' y 'Faltantes'

export function SemestresRealizados() {
  const [chartData, setChartData] = useState([]);
  const [totalSemesters, setTotalSemesters] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgressData = async () => {
      try {
        const response = await axios.get('/api/hacer/progress');
        console.log('Datos de progreso:', response.data); // Añade esto para depuración
        const { totalSemesters, completedSemesters, remainingSemesters } = response.data;

        setChartData([
          { name: "Realizados", value: completedSemesters },
          { name: "Faltantes", value: remainingSemesters },
        ]);

        setTotalSemesters(totalSemesters);
      } catch (error) {
        console.error("Error al obtener el progreso del ciclo HACER:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProgressData();
  }, []);

  if (loading) {
    return (
      <Card className="flex flex-col">
        <CardHeader className="items-center pb-0">
          <CardTitle>Progreso del Ciclo HACER</CardTitle>
          <CardDescription>Semestres completados vs faltantes</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 pb-0">
          <div className="flex justify-center">
            {/* Puedes usar un componente de skeleton o un spinner aquí */}
            <p>Cargando...</p>
          </div>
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

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Progreso del Ciclo HACER</CardTitle>
        <CardDescription>Semestres completados vs faltantes</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <div className="flex justify-center">
          <PieChart width={300} height={300}>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              fill="#8884d8"
              paddingAngle={5}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
              <Label
                position="center"
                content={({ viewBox }) => {
                  const { cx, cy } = viewBox || {};
                  return (
                    <text
                      x={cx}
                      y={cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      <tspan
                        x={cx}
                        y={cy}
                        className="fill-foreground text-3xl font-bold"
                      >
                        {totalSemesters.toLocaleString()}
                      </tspan>
                      <tspan
                        x={cx}
                        y={cy + 24}
                        className="fill-muted-foreground text-xs"
                      >
                        Semestres Totales
                      </tspan>
                    </text>
                  );
                }}
              />
            </Pie>
            <Tooltip />
          </PieChart>
        </div>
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
