import { StockMovementForm } from "@/components/stock-movement-form";
import { logger } from "@/lib/logger";
import { RecentMovements } from "@/components/recent-movements";

export default function Entradas() {
  // todo: remove mock functionality
  const mockProducts = [
    {
      id: '1',
      codigo: 'P001',
      nome: 'Notebook Dell Inspiron',
      estoque: 15
    },
    {
      id: '2',
      codigo: 'P002',
      nome: 'Mouse Wireless Logitech',
      estoque: 3
    },
    {
      id: '3',
      codigo: 'P003',
      nome: 'Teclado Mecânico',
      estoque: 0
    },
    {
      id: '4',
      codigo: 'P004',
      nome: 'Monitor 24 polegadas',
      estoque: 8
    }
  ];

  const mockEntries = [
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
      id: '3',
      tipo: 'entrada' as const,
      produtoNome: 'Teclado Mecânico',
      produtoCodigo: 'P003',
      quantidade: 15,
      data: new Date(2024, 11, 17, 16, 45),
      fornecedor: 'TechStore'
    }
  ];

  const handleSubmit = (data: any) => {
    logger.info('Entrada registrada', { context: data });
    // todo: implement real API call
  };

  return (
    <div className="space-y-6" data-testid="entradas-page">
      <div>
        <h1 className="text-3xl font-bold">Entradas de Estoque</h1>
        <p className="text-muted-foreground">Registre a entrada de produtos no estoque</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <StockMovementForm
          onSubmit={handleSubmit}
          products={mockProducts}
          type="entrada"
        />
        
        <RecentMovements movements={mockEntries} limit={10} />
      </div>
    </div>
  );
}