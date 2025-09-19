import { RecentMovements } from '../recent-movements';

export default function RecentMovementsExample() {
  // todo: remove mock functionality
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

  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-4">Movimentações Recentes</h2>
      <RecentMovements movements={mockMovements} />
    </div>
  );
}