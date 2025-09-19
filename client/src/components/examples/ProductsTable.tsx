import { ProductsTable } from '../products-table';

export default function ProductsTableExample() {
  // todo: remove mock functionality
  const mockProducts = [
    {
      id: '1',
      codigo: 'P001',
      nome: 'Notebook Dell Inspiron',
      descricao: 'Notebook para uso profissional com 8GB RAM',
      preco: 2500.00,
      estoque: 15,
      estoqueMinimo: 5
    },
    {
      id: '2',
      codigo: 'P002',
      nome: 'Mouse Wireless Logitech',
      descricao: 'Mouse sem fio com bateria de longa duração',
      preco: 89.90,
      estoque: 3,
      estoqueMinimo: 10
    },
    {
      id: '3',
      codigo: 'P003',
      nome: 'Teclado Mecânico',
      preco: 299.90,
      estoque: 0,
      estoqueMinimo: 5
    },
    {
      id: '4',
      codigo: 'P004',
      nome: 'Monitor 24 polegadas',
      descricao: 'Monitor Full HD com entrada HDMI e DisplayPort',
      preco: 899.90,
      estoque: 8,
      estoqueMinimo: 3
    }
  ];

  const handleEdit = (product: any) => {
    alert(`Editando produto: ${product.nome}`);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
      alert(`Produto ${id} excluído`);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-4">Tabela de Produtos</h2>
      <ProductsTable 
        products={mockProducts} 
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}