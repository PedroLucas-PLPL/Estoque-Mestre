import { StockMovementForm } from '../stock-movement-form';
import { logger } from "@/lib/logger";

export default function StockMovementFormExample() {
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
    }
  ];

  const handleSubmit = (data: any) => {
    logger.info('Dados da movimentação registrados', { context: data });
    alert('Movimentação registrada com sucesso!');
  };

  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-4">Formulário de Movimentação</h2>
      <StockMovementForm onSubmit={handleSubmit} products={mockProducts} />
    </div>
  );
}