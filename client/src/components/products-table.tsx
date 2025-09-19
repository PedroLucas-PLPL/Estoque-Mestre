import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Edit, Trash2, Search, AlertTriangle } from "lucide-react";
import { useState } from "react";

interface Product {
  id: string;
  codigo: string;
  nome: string;
  descricao?: string;
  preco: number;
  estoque: number;
  estoqueMinimo: number;
}

interface ProductsTableProps {
  products: Product[];
  onEdit?: (product: Product) => void;
  onDelete?: (id: string) => void;
}

export function ProductsTable({ products, onEdit, onDelete }: ProductsTableProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter((product) =>
    product.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.codigo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStockStatus = (estoque: number, estoqueMinimo: number) => {
    if (estoque === 0) {
      return { label: "Esgotado", variant: "destructive" as const, icon: true };
    } else if (estoque <= estoqueMinimo) {
      return { label: "Estoque Baixo", variant: "secondary" as const, icon: true };
    } else {
      return { label: "Em Estoque", variant: "default" as const, icon: false };
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Lista de Produtos</CardTitle>
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="input-search-products"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Código</TableHead>
              <TableHead>Nome</TableHead>
              <TableHead>Preço</TableHead>
              <TableHead>Estoque</TableHead>
              <TableHead>Est. Mín.</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product) => {
              const stockStatus = getStockStatus(product.estoque, product.estoqueMinimo);
              return (
                <TableRow key={product.id} data-testid={`row-product-${product.id}`}>
                  <TableCell className="font-medium" data-testid={`cell-codigo-${product.id}`}>
                    {product.codigo}
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium" data-testid={`cell-nome-${product.id}`}>
                        {product.nome}
                      </div>
                      {product.descricao && (
                        <div className="text-sm text-muted-foreground truncate max-w-48">
                          {product.descricao}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell data-testid={`cell-preco-${product.id}`}>
                    {formatPrice(product.preco)}
                  </TableCell>
                  <TableCell>
                    <span 
                      className={`font-medium ${
                        product.estoque <= product.estoqueMinimo ? 'text-destructive' : ''
                      }`}
                      data-testid={`cell-estoque-${product.id}`}
                    >
                      {product.estoque}
                    </span>
                  </TableCell>
                  <TableCell data-testid={`cell-estoque-minimo-${product.id}`}>
                    {product.estoqueMinimo}
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={stockStatus.variant}
                      className="flex items-center gap-1 w-fit"
                      data-testid={`badge-status-${product.id}`}
                    >
                      {stockStatus.icon && <AlertTriangle className="h-3 w-3" />}
                      {stockStatus.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          console.log('Editando produto:', product.id);
                          onEdit?.(product);
                        }}
                        data-testid={`button-edit-${product.id}`}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          console.log('Deletando produto:', product.id);
                          onDelete?.(product.id);
                        }}
                        data-testid={`button-delete-${product.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-8 text-muted-foreground" data-testid="empty-state-products">
            {searchTerm ? 'Nenhum produto encontrado.' : 'Nenhum produto cadastrado.'}
          </div>
        )}
      </CardContent>
    </Card>
  );
}