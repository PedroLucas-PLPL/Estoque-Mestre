import { Package, Plus, TrendingDown, TrendingUp, BarChart3, AlertTriangle, Home } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useLocation } from "wouter";
import { Badge } from "@/components/ui/badge";

const menuItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: Home,
  },
  {
    title: "Produtos",
    url: "/produtos",
    icon: Package,
  },
  {
    title: "Entradas",
    url: "/entradas",
    icon: TrendingUp,
  },
  {
    title: "Saídas",
    url: "/saidas",
    icon: TrendingDown,
  },
  {
    title: "Relatórios",
    url: "/relatorios",
    icon: BarChart3,
  },
];

interface AppSidebarProps {
  lowStockCount?: number;
}

export function AppSidebar({ lowStockCount = 0 }: AppSidebarProps) {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sm font-semibold text-sidebar-foreground">
            Sistema de Estoque
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={location === item.url}
                    data-testid={`nav-${item.title.toLowerCase()}`}
                  >
                    <a href={item.url} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                      {item.title === "Produtos" && lowStockCount > 0 && (
                        <Badge 
                          variant="destructive" 
                          className="ml-auto h-5 text-xs"
                          data-testid="badge-low-stock"
                        >
                          {lowStockCount}
                        </Badge>
                      )}
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {lowStockCount > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel className="text-sm font-semibold text-destructive flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Alertas
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <div className="p-3 bg-destructive/10 rounded-md border border-destructive/20" data-testid="alert-low-stock">
                <p className="text-sm text-destructive font-medium">
                  {lowStockCount} produto{lowStockCount > 1 ? 's' : ''} com estoque baixo
                </p>
                <p className="text-xs text-destructive/80 mt-1">
                  Verifique os produtos que precisam de reposição
                </p>
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>
    </Sidebar>
  );
}