import React, { ReactNode } from "react";
import { Link, usePage, router } from "@inertiajs/react";
import { PageProps as InertiaPageProps } from '@inertiajs/core';
import { Home, Users, Building2, LogOut, UserCog } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/toaster";
import Alert from "@/components/Alerts";

interface SidebarLinkProps {
  icon: React.ElementType;
  children: ReactNode;
  href: string;
  active: boolean;
}

function SidebarLink({ icon: Icon, children, href, active }: SidebarLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-lg w-full text-left transition-colors",
        active
          ? "bg-gradient-to-r from-blue-500/10 to-indigo-500/10 text-blue-700 font-medium"
          : "text-gray-600 hover:bg-gray-100"
      )}
    >
      <Icon className={cn("h-5 w-5", active ? "text-blue-600" : "text-gray-500")} />
      <span>{children}</span>
    </Link>
  );
}

interface AdminLayoutProps {
  children: ReactNode;
  header?: ReactNode;
}

interface User {
  id: number;
  name: string;
  email: string;
  first_name?: string;
  roles?: string[];
}

interface Auth {
  user: User;
}

interface PageProps extends InertiaPageProps {
  auth: Auth;
}

export default function AdminLayout({ children, header }: AdminLayoutProps) {
  const { auth } = usePage<PageProps>().props;
  
  const roles = auth.user.roles || [];
  const isAdmin = roles.includes('admin');
  const isCoAdmin = roles.includes('coadmin');
  const { url } = usePage();
  const pathname = url;

  const getActiveSection = () => {
    if (pathname.includes("/admin/candidates")) return "candidates";
    if (pathname.includes("/admin/organs")) return "organs";
    if (pathname.includes("/admin/configuration")) return "configuration";
    if (pathname.includes("/admin/users")) return "users";
    return "dashboard";
  };

  const activeSection = getActiveSection();

  const handleLogout = () => {
    router.post(route("logout"));
  };

  const getSectionTitle = () => {
    switch (activeSection) {
      case "candidates":
        return "Gestión de Candidatos";
      case "organs":
        return "Gestión de Órganos/Consejos";
      case "users":
        return "Gestión de Usuarios";
      case "configuration":
        return "Configuración";
      default:
        return "Dashboard";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 p-4 hidden md:block">
        <div className="flex items-center gap-2 mb-8">
          <img
            src="https://tecnologicocomfenalco.edu.co//wp-content/uploads/2024/02/Logo-Tecnologico-Comfenalco.png"
            alt="Tecnologico Comfenalco"
            width={40}
            height={40}
            className="rounded-sm"
          />
          <div>
            <h2 className="font-bold text-gray-800">Panel Admin</h2>
            <p className="text-xs text-gray-500">Sistema de Votación</p>
          </div>
        </div>

        <div className="space-y-1 mb-6">
          {/* Dashboard visible para ambos roles */}
          {(isAdmin || isCoAdmin) && (
            <SidebarLink
              href="/admin"
              active={activeSection === "dashboard"}
              icon={Home}
            >
              Dashboard
            </SidebarLink>
          )}

          {/* Elementos solo para Admin */}
          {isAdmin && (
            <>
              <SidebarLink
                href="/admin/candidates"
                active={activeSection === "candidates"}
                icon={Users}
              >
                Candidatos
              </SidebarLink>

              <SidebarLink
                href="/admin/organs"
                active={activeSection === "organs"}
                icon={Building2}
              >
                Órganos/Consejos
              </SidebarLink>

              <SidebarLink
                href="/admin/users"
                active={activeSection === "users"}
                icon={UserCog}
              >
                Usuarios
              </SidebarLink>
            </>
          )}
        </div>

        <div className="pt-4 mt-6 border-t border-gray-200">
          <Button
            variant="outline"
            className="w-full justify-start text-gray-600"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Cerrar Sesión
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 py-4 px-6 flex justify-between items-center sticky top-0 z-10">
          <div className="flex items-center gap-4">
            {header ? (
              header
            ) : (
              <h1 className="text-xl font-bold text-gray-800">{getSectionTitle()}</h1>
            )}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100">
              <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-medium">
                {auth.user.first_name?.charAt(0) || "A"}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {auth.user.first_name || 'Usuario'}
                </p>
                <p className="text-xs text-gray-500">
                  {isAdmin ? 'Administrador' : 'Co-Administrador'}
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
   
          {children}
           
           <Alert/>
        </main>
      </div>
    </div>
  );
}

