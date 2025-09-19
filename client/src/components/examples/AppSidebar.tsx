import { AppSidebar } from '../app-sidebar';
import { SidebarProvider } from "@/components/ui/sidebar";

export default function AppSidebarExample() {
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar lowStockCount={3} />
        <div className="flex-1 p-6">
          <h2 className="text-lg font-semibold">Conteúdo Principal</h2>
          <p className="text-muted-foreground">A sidebar está funcionando com alertas de estoque baixo.</p>
        </div>
      </div>
    </SidebarProvider>
  );
}