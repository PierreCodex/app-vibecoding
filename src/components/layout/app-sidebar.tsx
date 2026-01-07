"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import {
  Boxes,
  ChevronDown,
  Home,
  List,
  Ruler,
  Tag,
  Warehouse,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../ui/button";

export function AppSidebar() {
  const pathname = usePathname();

  const isActive = (path: string, exact = false) => {
    return exact ? pathname === path : pathname.startsWith(path);
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Warehouse className="text-primary" size={24} />
          <h2 className="font-headline text-xl font-semibold text-sidebar-foreground">
            Retail IMS
          </h2>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/dashboard", true)}
              tooltip="Dashboard"
            >
              <Link href="/dashboard">
                <Home />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/products")}
              tooltip="Products"
            >
              <Link href="/products">
                <Boxes />
                <span>Productos</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              isSubmenu
              isActive={isActive("/catalogs")}
              className="justify-between"
            >
              <div className="flex items-center gap-2">
                <List />
                <span>Catálogos</span>
              </div>
              <ChevronDown className="size-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
            </SidebarMenuButton>
            <SidebarMenuSub>
              <SidebarMenuSubItem>
                <SidebarMenuSubButton asChild isActive={isActive("/catalogs/categories")}>
                  <Link href="/catalogs/categories">
                    <Tag/>
                    <span>Categorías</span>
                  </Link>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
              <SidebarMenuSubItem>
                <SidebarMenuSubButton asChild isActive={isActive("/catalogs/marcas")}>
                  <Link href="/catalogs/marcas">
                    <List/>
                    <span>Marcas</span>
                  </Link>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
              <SidebarMenuSubItem>
                <SidebarMenuSubButton asChild isActive={isActive("/catalogs/unidades")}>
                  <Link href="/catalogs/unidades">
                    <Ruler/>
                    <span>U. Medidas</span>
                  </Link>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            </SidebarMenuSub>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        {/* Can add user profile here later */}
      </SidebarFooter>
    </Sidebar>
  );
}

export function AppSidebarTrigger() {
    return <SidebarTrigger className="md:hidden" />;
}
