import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Save } from "lucide-react";
import { format } from "date-fns";
import { logger } from "@/lib/logger";

const movementSchema = z.object({
  produtoId: z.string().min(1, "Produto é obrigatório"),
  tipo: z.enum(["entrada", "saida"], {
    required_error: "Tipo de movimentação é obrigatório"
  }),
  quantidade: z.number().min(1, "Quantidade deve ser maior que zero"),
  observacao: z.string().optional(),
  fornecedor: z.string().optional(),
});

type MovementFormData = z.infer<typeof movementSchema>;

interface Product {
  id: string;
  codigo: string;
  nome: string;
  estoque: number;
}

interface StockMovementFormProps {
  onSubmit: (data: MovementFormData) => void;
  products: Product[];
  type?: "entrada" | "saida";
}

export function StockMovementForm({ onSubmit, products, type }: StockMovementFormProps) {
  const form = useForm<MovementFormData>({
    resolver: zodResolver(movementSchema),
    defaultValues: {
      produtoId: "",
      tipo: type || "entrada",
      quantidade: 1,
      observacao: "",
      fornecedor: "",
    },
  });

  const selectedType = form.watch("tipo");
  const selectedProductId = form.watch("produtoId");
  const selectedProduct = products.find(p => p.id === selectedProductId);

  const handleSubmit = (data: MovementFormData) => {
    logger.info('Movimentação submetida', { context: data });
    onSubmit(data);
  };

  const isEntrada = selectedType === "entrada";
  const Icon = isEntrada ? TrendingUp : TrendingDown;
  const title = isEntrada ? "Registrar Entrada" : "Registrar Saída";
  const colorClass = isEntrada ? "text-chart-2" : "text-chart-3";

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Icon className={`h-5 w-5 ${colorClass}`} />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            {!type && (
              <FormField
                control={form.control}
                name="tipo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo de Movimentação</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-tipo">
                          <SelectValue placeholder="Selecione o tipo" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="entrada">Entrada</SelectItem>
                        <SelectItem value="saida">Saída</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="produtoId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Produto</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-produto">
                        <SelectValue placeholder="Selecione o produto" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {products.map((product) => (
                        <SelectItem key={product.id} value={product.id}>
                          {product.codigo} - {product.nome}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {selectedProduct && (
              <div className="p-3 bg-muted rounded-md" data-testid="product-info">
                <p className="text-sm">
                  <span className="font-medium">Estoque atual:</span> {selectedProduct.estoque} unidades
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="quantidade"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Quantidade</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="1"
                        placeholder="0"
                        data-testid="input-quantidade"
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {isEntrada && (
                <FormField
                  control={form.control}
                  name="fornecedor"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fornecedor (Opcional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Nome do fornecedor"
                          data-testid="input-fornecedor"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </div>

            <FormField
              control={form.control}
              name="observacao"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Observação (Opcional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Informações adicionais sobre a movimentação..."
                      className="resize-none"
                      data-testid="input-observacao"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <div className="text-sm text-muted-foreground flex-1">
                <p><span className="font-medium">Data:</span> {format(new Date(), "dd/MM/yyyy 'às' HH:mm")}</p>
              </div>
              <div className="flex gap-4">
                <Button type="button" variant="outline" data-testid="button-cancel">
                  Cancelar
                </Button>
                <Button type="submit" data-testid="button-save">
                  <Save className="h-4 w-4 mr-2" />
                  Registrar {isEntrada ? "Entrada" : "Saída"}
                </Button>
              </div>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}