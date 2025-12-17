import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { logger } from "@/lib/logger";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Download, BarChart3, Calendar, Filter } from "lucide-react";
import { DashboardStats } from "@/components/dashboard-stats";
import { RecentMovements } from "@/components/recent-movements";
import { useState } from "react";

export default function Relatorios() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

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
    },
    {
      id: '4',
      tipo: 'saida' as const,
      produtoNome: 'Monitor 24 polegadas',
      produtoCodigo: 'P004',
      quantidade: 2,
      data: new Date(2024, 11, 17, 11, 20),
      observacao: 'Transferência para filial'
    }
  ];

  const handleExportReport = () => {
    console.log('Exportando relatório:', { startDate, endDate });
    // todo: implement real export functionality
  };

  const handleFilterReport = () => {
    logger.info('Filtrando relatório', { context: { startDate, endDate } });
    // todo: implement real filter functionality
  };

  return (
    <div className="space-y-6" data-testid="relatorios-page">
      <div>
        <h1 className="text-3xl font-bold">Relatórios</h1>
        <p className="text-muted-foreground">Analise a movimentação e performance do seu estoque</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Filtros do Relatório
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="start-date">Data de Início</Label>
              <Input
                id="start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                data-testid="input-start-date"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end-date">Data de Fim</Label>
              <Input
                id="end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                data-testid="input-end-date"
              />
            </div>
            <div className="flex items-end gap-2">
              <Button onClick={handleFilterReport} variant="outline" data-testid="button-filter">
                <Filter className="h-4 w-4 mr-2" />
                Filtrar
              </Button>
              <Button onClick={handleExportReport} data-testid="button-export">
                <Download className="h-4 w-4 mr-2" />
                Exportar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <DashboardStats {...mockStats} />

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentMovements movements={mockMovements} limit={20} />
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Resumo do Período
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-chart-2" data-testid="total-entries">
                  45
                </div>
                <div className="text-sm text-muted-foreground">Total de Entradas</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-chart-3" data-testid="total-exits">
                  32
                </div>
                <div className="text-sm text-muted-foreground">Total de Saídas</div>
              </div>
            </div>
            
            <div className="pt-4 border-t">
              <div className="text-center">
                <div className="text-lg font-semibold text-primary" data-testid="net-movement">
                  +13 unidades
                </div>
                <div className="text-sm text-muted-foreground">Saldo Líquido do Período</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}