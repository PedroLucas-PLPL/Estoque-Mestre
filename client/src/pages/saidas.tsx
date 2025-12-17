import { StockMovementForm } from "@/components/stock-movement-form";
import { logger } from "@/lib/logger";
import { RecentMovements } from "@/components/recent-movements";

export default function Saidas() {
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

  const mockExits = [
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
      id: '4',
      tipo: 'saida' as const,
      produtoNome: 'Monitor 24 polegadas',
      produtoCodigo: 'P004',
      quantidade: 2,
      data: new Date(2024, 11, 17, 11, 20),
      observacao: 'Transferência para filial'
    }
  ];

  const handleSubmit = (data: any) => {
    logger.info('Saída registrada', { context: data });
    // todo: implement real API call
  };

  return (
    <div className="space-y-6" data-testid="saidas-page">
      <div>
        <h1 className="text-3xl font-bold">Saídas de Estoque</h1>
        <p className="text-muted-foreground">Registre a saída de produtos do estoque</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <StockMovementForm
          onSubmit={handleSubmit}
          products={mockProducts}
          type="saida"
        />
        
        <RecentMovements movements={mockExits} limit={10} />
      </div>
    </div>
  );
}