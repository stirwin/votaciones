// resources/js/Pages/Admin/AdminDashboard.jsx

import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, LineChart, Line, LabelList, Label } from 'recharts';
import { AudioLines, Users, Shield, ClipboardList, TrendingUp, BarChart2 } from "lucide-react";
import { Tabs, TabsTrigger, TabsList, TabsContent } from '@/components/ui/tabs';
//import 'chart.js/auto'; // Importa esto si usas Chart.js v3 o superior

// Definir un tipo para los ciclos
type CicloType = 'PLANEAR' | 'HACER' | 'VERIFICAR' | 'ACTUAR';


// Definir la interfaz para los datos de actividades por ciclo
interface ActividadPorCiclo {
  ciclo: CicloType;
  completadas: number;
  pendientes: number;
}

interface Props {
  stats: {
    totalUsers: number;
    totalRoles: number;
    totalActivities: number;
  };
  recentActivities: any[];
  users: any[];
  allUsers: any[];
  selectedUserId: string | null;
  actividadesPorUsuario: Array<{
    name: string;
    actividades: number;
  }>;
  actividadesPorCiclo: ActividadPorCiclo[];
  progresoGeneral: Array<{
    name: CicloType;
    value: number;
  }>;
  tendenciasActividades: any[];
}

const cicloColors = {
  PLANEAR: "#FCB3AD",
  HACER: "#C6C7F8",
  VERIFICAR: "#C9DCF2",
  ACTUAR: "#CFF7D3"
};

interface LabelProps {
  viewBox: {
    cx: number;
    cy: number;
    innerRadius: number;
    outerRadius: number;
    startAngle: number;
    endAngle: number;
    paddingAngle: number;
  };
}

function AdminDashboard({
  stats,
  recentActivities,
  users,
  allUsers,
  selectedUserId,
  actividadesPorUsuario = [],
  actividadesPorCiclo = [],
  progresoGeneral = [],
  tendenciasActividades = [],
}: Props) {
  const userData = [
    {
      name: 'Usuarios',
      total: stats.totalUsers,
    }
  ];
  const { data, setData, get } = useForm({
    user_id: selectedUserId,
  });

  const handleUserChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const userId = e.target.value;
    window.location.href = route('admin.dashboard', {
      user_id: userId === '' ? null : userId
    });
  };

  const userColors = [
    "#FCB3AD", "#C6C7F8", "#C9DCF2", "#CFF7D3",
    "#FFB6C1", "#ADD8E6", "#DDA0DD", "#98FB98"
  ];

  const formattedUserData = actividadesPorUsuario?.map((user, index) => ({
    ...user,
    fill: userColors[index % userColors.length],
  })) || [];

  const cycleColors: Record<CicloType, string> = {
    PLANEAR: "#FCB3AD",
    HACER: "#C6C7F8",
    VERIFICAR: "#C9DCF2",
    ACTUAR: "#CFF7D3"
  };

  const renderCustomLabel = (props: LabelProps) => {
    const { viewBox } = props;
    const { cx, cy } = viewBox;
    return (
      <text
        x={cx}
        y={cy}
        fill="#888"
        textAnchor="middle"
        dominantBaseline="central"
        className="text-sm font-medium"
      >
        Progreso
      </text>
    );
  };

  return (
    <AdminLayout>
      <Head title="Panel de Administración" />

      <div className="flex-col md:flex justify-center items-center border rounded">
        <div className="w-full flex-1 space-y-4 p-8 pt-6">
          <div className="flex items-center justify-between space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Panel de Administración</h2>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Total Usuarios */}
            <Card>
              <CardContent className="flex px-6 py-3">
                <div className="w-5/6">
                  <div className="flex justify-center items-center h-10 w-10 text-white p-3 rounded"
                    style={{ backgroundColor: "#FCB3AD" }}>
                    <Users className="h-6 w-6" />
                  </div>
                  <h1 className="text-muted-foreground">Total Usuarios</h1>
                  <p className="text-lg font-semibold">{stats.totalUsers}</p>
                  <AudioLines className="h-4 w-4 text-red-300" />
                </div>
                <div>
                  <div className="w-6 h-full bg-gray-100 rounded-lg flex justify-center items-end relative">
                    <div className="h-full w-6 rounded"
                      style={{ height: '60%', backgroundColor: "#FCB3AD" }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Total Roles */}
            <Card>
              <CardContent className="flex px-6 py-3">
                <div className="w-5/6">
                  <div className="flex justify-center items-center h-10 w-10 text-white p-3 rounded"
                    style={{ backgroundColor: "#C6C7F8" }}>
                    <Shield className="h-6 w-6" />
                  </div>
                  <h1 className="text-muted-foreground">Total Roles</h1>
                  <p className="text-lg font-semibold">{stats.totalRoles}</p>
                  <AudioLines className="h-4 w-4 text-red-300" />
                </div>
                <div>
                  <div className="w-6 h-full bg-gray-100 rounded-lg flex justify-center items-end relative">
                    <div className="h-full w-6 rounded"
                      style={{ height: '40%', backgroundColor: "#C6C7F8" }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Total Actividades */}
            <Card>
              <CardContent className="flex px-6 py-3">
                <div className="w-5/6">
                  <div className="flex justify-center items-center h-10 w-10 text-white p-3 rounded"
                    style={{ backgroundColor: "#C9DCF2" }}>
                    <ClipboardList className="h-6 w-6" />
                  </div>
                  <h1 className="text-muted-foreground">Total Actividades</h1>
                  <p className="text-lg font-semibold">{stats.totalActivities}</p>
                  <AudioLines className="h-4 w-4 text-red-300" />
                </div>
                <div>
                  <div className="w-6 h-full bg-gray-100 rounded-lg flex justify-center items-end relative">
                    <div className="h-full w-6 rounded"
                      style={{ height: '80%', backgroundColor: "#C9DCF2" }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Gráfica y Actividades Grid */}
          <div className="grid grid-cols-1 gap-4 ">
            {/* Gráficas Estadísticas */}
            <Card className="col-span-1 lg:col-span-7">
              <CardHeader>
                <CardTitle>Estadísticas del Sistema</CardTitle>
                <Tabs defaultValue="usuarios" className="w-full">
                  <TabsList>
                    <TabsTrigger value="usuarios">Usuarios</TabsTrigger>
                    <TabsTrigger value="actividades">Actividades por Ciclo</TabsTrigger>
                    <TabsTrigger value="progreso">Progreso General</TabsTrigger>
                    <TabsTrigger value="tendencias">Tendencias</TabsTrigger>
                  </TabsList>

                  {/* Nueva Tab de Progreso por Usuario */}
                  <TabsContent value="usuarios">
                    <Card className="border-0 shadow-none">
                      <CardHeader>
                        <CardTitle>Actividades Realizadas por Usuario</CardTitle>
                        <CardDescription>
                          Cantidad de actividades completadas por cada usuario
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="h-[250px] flex justify-center">
                          <BarChart
                            width={600}
                            height={350}
                            data={formattedUserData}
                            margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis
                              dataKey="name"
                              tickLine={false}
                              axisLine={false}
                              angle={-45}
                              textAnchor="end"
                              height={60}
                              tick={{ fontSize: 12 }}
                            />
                            <YAxis
                              tickLine={false}
                              axisLine={false}
                              tick={{ fontSize: 12 }}
                              domain={[0, 'auto']}
                            />
                            <Bar
                              dataKey="actividades"
                              radius={[8, 8, 0, 0]}
                            >
                              {formattedUserData.map((entry, index) => (
                                <Cell
                                  key={`cell-${index}`}
                                  fill={entry.fill}
                                />
                              ))}
                              <LabelList
                                dataKey="actividades"
                                position="top"

                                style={{ fill: '#666', fontSize: 12 }}
                              />
                            </Bar>
                          </BarChart>
                        </div>
                      </CardContent>
                      <CardFooter className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                        <TrendingUp className="h-4 w-4" />
                        <span>Cantidad de actividades completadas por cada usuario</span>
                      </CardFooter>
                    </Card>
                  </TabsContent>
                  {/* Gráfica de Actividades por Ciclo */}
                  <TabsContent value="actividades">
                    <Card className="border-0 shadow-none">
                      <CardHeader>
                        <CardTitle>Actividades por Ciclo PHVA</CardTitle>
                        <CardDescription>
                          Distribución de actividades completadas y pendientes por cada fase
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="h-[400px] flex justify-center">
                          <BarChart
                            width={600}
                            height={350}
                            data={actividadesPorCiclo}
                            margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis
                              dataKey="ciclo"
                              tickLine={false}
                              axisLine={false}
                              tick={{ fontSize: 12 }}
                            />
                            <YAxis
                              tickLine={false}
                              axisLine={false}
                              tick={{ fontSize: 12 }}
                            />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: 'white',
                                border: '1px solid #e2e8f0',
                                borderRadius: '8px',
                                padding: '8px'
                              }}
                            />
                            <Legend />
                            <Bar dataKey="completadas" name="Completadas" radius={[8, 8, 0, 0]}>
                              {actividadesPorCiclo.map((entry: ActividadPorCiclo) => (
                                <Cell
                                  key={`comp-${entry.ciclo}`}
                                  fill={cycleColors[entry.ciclo]}
                                />
                              ))}
                            </Bar>
                            <Bar dataKey="pendientes" name="Pendientes" radius={[8, 8, 0, 0]}>
                              {actividadesPorCiclo.map((entry: ActividadPorCiclo) => (
                                <Cell
                                  key={`pend-${entry.ciclo}`}
                                  fill={`${cycleColors[entry.ciclo]}80`}
                                />
                              ))}
                            </Bar>
                          </BarChart>
                        </div>
                      </CardContent>
                      <CardFooter className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                        <BarChart2 className="h-4 w-4" />
                        <span>Comparativa de actividades por cada fase del ciclo PHVA</span>
                      </CardFooter>
                    </Card>
                  </TabsContent>

                  {/* Gráfica de Progreso General */}
                  <TabsContent value="progreso">
                    <Card className="border-0 shadow-none">
                      <CardHeader>
                        <CardTitle>Progreso General del Ciclo PHVA</CardTitle>
                        <CardDescription>
                          Porcentaje de avance en cada fase del ciclo
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="h-[400px] flex justify-center">
                          <PieChart width={600} height={350}>
                            <Pie
                              data={progresoGeneral}
                              cx={300}
                              cy={175}
                              innerRadius={60}
                              outerRadius={120}
                              paddingAngle={5}
                              dataKey="value"
                            >
                              {progresoGeneral.map((entry) => (
                                <Cell
                                  key={`cell-${entry.name}`}
                                  fill={cycleColors[entry.name]}
                                />
                              ))}
                              <Label
                                content={renderCustomLabel}
                                position="center"
                              />
                            </Pie>
                            <Tooltip
                              formatter={(value: number) => `${value}%`}
                              contentStyle={{
                                backgroundColor: 'white',
                                border: '1px solid #e2e8f0',
                                borderRadius: '8px',
                                padding: '8px'
                              }}
                            />
                            <Legend
                              verticalAlign="bottom"
                              height={36}
                              formatter={(value: string) => {
                                const entry = progresoGeneral.find(item => item.name === value);
                                return `${value} (${entry?.value}%)`;
                              }}
                            />
                          </PieChart>
                        </div>
                      </CardContent>
                      <CardFooter className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                        <PieChart className="h-4 w-4" />
                        <span>Distribución del progreso en el ciclo PHVA</span>
                      </CardFooter>
                    </Card>
                  </TabsContent>

                  {/* Gráfica de Tendencias */}
                  <TabsContent value="tendencias">
                    <Card className="border-0 shadow-none">
                      <CardHeader>
                        <CardTitle>Tendencias de Actividades</CardTitle>
                        <CardDescription>
                          Evolución de actividades completadas en los últimos 7 días
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="h-[400px] flex justify-center">
                          <LineChart
                            width={600}
                            height={350}
                            data={tendenciasActividades}
                            margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis
                              dataKey="fecha"
                              tickLine={false}
                              axisLine={false}
                              tick={{ fontSize: 12 }}
                              angle={-45}
                              textAnchor="end"
                              height={60}
                            />
                            <YAxis
                              tickLine={false}
                              axisLine={false}
                              tick={{ fontSize: 12 }}
                            />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: 'white',
                                border: '1px solid #e2e8f0',
                                borderRadius: '8px',
                                padding: '8px'
                              }}
                            />
                            <Line
                              type="monotone"
                              dataKey="actividades"
                              stroke="#8884d8"
                              strokeWidth={2}
                              dot={{ fill: '#8884d8', r: 4 }}
                              activeDot={{ r: 6 }}
                              name="Actividades Completadas"
                            />
                          </LineChart>
                        </div>
                      </CardContent>
                      <CardFooter className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                        <TrendingUp className="h-4 w-4" />
                        <span>Tendencia de completitud de actividades en el tiempo</span>
                      </CardFooter>
                    </Card>
                  </TabsContent>
                </Tabs>
              </CardHeader>
            </Card>

            {/* Actividades Recientes */}
            <Card className="col-span-1 lg:col-span-3">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Actividad Reciente</CardTitle>
                  <select
                    id="userFilter"
                    name="user_id"
                    className="mt-1 block w-1/2 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                    value={selectedUserId || 'all'}
                    onChange={handleUserChange}
                  >
                    <option value="all">Todos los usuarios</option>
                    {allUsers?.map((user) => (
                      <option key={user.id} value={user.id}>{user.name}</option>
                    ))}
                  </select>
                </div>
              </CardHeader>
              <CardContent >
                <div className="space-y-5  ">
                  {recentActivities.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-center p-4 rounded-lg transition-all hover:bg-gray-50 border-b"
                      style={{
                        borderLeft: `4px solid ${cicloColors[activity.ciclo] || '#gray-300'}`,
                      }}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-gray-900">{activity.description}</h3>
                          <span
                            className="px-2 py-1 text-xs rounded-md border font-bold"
                            style={{
                              backgroundColor: cicloColors[activity.ciclo] + '20',
                              color: cicloColors[activity.ciclo],
                            }}
                          >
                            {activity.ciclo}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {activity.created_at}
                          </span>
                          <span className="flex items-center gap-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            {activity.user.name}
                          </span>
                          <span className={`flex items-center gap-1 ${activity.realizado ? 'text-green-600' : 'text-orange-600'}`}>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={activity.realizado ? "M5 13l4 4L19 7" : "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"} />
                            </svg>
                            {activity.realizado ? 'Completado' : 'Pendiente'}
                          </span>
                          <span className="flex items-center gap-1 text-sm text-gray-500 border rounded p-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                            {activity.archivo ? (
                              <a href={`/storage/${activity.archivo}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 font-semibold underline">
                                Ver archivo
                              </a>
                            ) : 'Sin archivo a'}

                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                  {recentActivities.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                      </svg>
                      <p className="mt-2 text-sm">No hay actividades para mostrar.</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabla de Usuarios */}
          <Card>
            <CardHeader>
              <CardTitle>Usuarios Registrados</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Nombre
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Rol
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                <span className="text-gray-500 font-medium">
                                  {user.name.charAt(0).toUpperCase()}
                                </span>
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{user.name}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {user.email}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            {user.role}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;
