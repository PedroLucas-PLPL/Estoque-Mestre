import { useState } from "react";
import { ProductsTable } from "@/components/products-table";
import { ProductForm } from "@/components/product-form";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus } from "lucide-react";

export default function Produtos() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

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

  const handleSubmit = (data: any) => {
    console.log('Produto submetido:', data);
    setIsDialogOpen(false);
    setEditingProduct(null);
    // todo: implement real API call
  };

  const handleEdit = (product: any) => {
    setEditingProduct(product);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
      console.log('Deletando produto:', id);
      // todo: implement real API call
    }
  };

  const handleNewProduct = () => {
    setEditingProduct(null);
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6" data-testid="produtos-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Produtos</h1>
          <p className="text-muted-foreground">Gerencie o catálogo de produtos do seu estoque</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleNewProduct} data-testid="button-new-product">
              <Plus className="h-4 w-4 mr-2" />
              Novo Produto
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>
                {editingProduct ? 'Editar Produto' : 'Cadastrar Novo Produto'}
              </DialogTitle>
            </DialogHeader>
            <ProductForm
              onSubmit={handleSubmit}
              initialData={editingProduct}
              isEditing={!!editingProduct}
            />
          </DialogContent>
        </Dialog>
      </div>

      <ProductsTable
        products={mockProducts}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}