import { DashboardStats } from "@/components/dashboard-stats";
import { RecentMovements } from "@/components/recent-movements";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Package, TrendingUp, TrendingDown } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  // todo: remove mock functionality
  const mockStats = {
    totalProducts: 156,
    lowStockProducts: 8,
    totalEntries: 45,
    totalExits: 32,
  };

  const mockMovements = [
    {
      id: '1',
      tipo: 'entrada' as const,
      produtoNome: 'Notebook Dell Inspiron',
      produtoCodigo: 'P001',
      quantidade: 10,
      data: new Date(2024, 11, 18, 14, 30),
      fornecedor: 'Dell Brasil',
      observacao: 'Compra mensal de notebooks'
    },
    {
      id: '2',
      tipo: 'saida' as const,
      produtoNome: 'Mouse Wireless Logitech',
      produtoCodigo: 'P002',
      quantidade: 5,
      data: new Date(2024, 11, 18, 10, 15),
      observacao: 'Venda para cliente corporativo'
    },
    {
      id: '3',
      tipo: 'entrada' as const,
      produtoNome: 'Teclado Mecânico',
      produtoCodigo: 'P003',
      quantidade: 15,
      data: new Date(2024, 11, 17, 16, 45),
      fornecedor: 'TechStore'
    }
  ];

  return (
    <div className="space-y-6" data-testid="dashboard-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Visão geral do seu controle de estoque</p>
        </div>
        <div className="flex gap-2">
          <Button asChild data-testid="button-new-entry">
            <Link href="/entradas">
              <TrendingUp className="h-4 w-4 mr-2" />
              Nova Entrada
            </Link>
          </Button>
          <Button asChild data-testid="button-new-product">
            <Link href="/produtos">
              <Plus className="h-4 w-4 mr-2" />
              Novo Produto
            </Link>
          </Button>
        </div>
      </div>

      <DashboardStats {...mockStats} />

      <div className="grid gap-6 md:grid-cols-2">
        <RecentMovements movements={mockMovements} limit={5} />
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Ações Rápidas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button asChild variant="outline" className="w-full justify-start" data-testid="quick-action-products">
              <Link href="/produtos">
                <Package className="h-4 w-4 mr-2" />
                Gerenciar Produtos
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start" data-testid="quick-action-entries">
              <Link href="/entradas">
                <TrendingUp className="h-4 w-4 mr-2" />
                Registrar Entrada
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start" data-testid="quick-action-exits">
              <Link href="/saidas">
                <TrendingDown className="h-4 w-4 mr-2" />
                Registrar Saída
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}