import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Clock } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface Movement {
  id: string;
  tipo: "entrada" | "saida";
  produtoNome: string;
  produtoCodigo: string;
  quantidade: number;
  data: Date;
  fornecedor?: string;
  observacao?: string;
}

interface RecentMovementsProps {
  movements: Movement[];
  limit?: number;
}

export function RecentMovements({ movements, limit = 5 }: RecentMovementsProps) {
  const recentMovements = movements
    .sort((a, b) => b.data.getTime() - a.data.getTime())
    .slice(0, limit);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Movimentações Recentes
        </CardTitle>
      </CardHeader>
      <CardContent>
        {recentMovements.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground" data-testid="empty-movements">
            Nenhuma movimentação registrada.
          </div>
        ) : (
          <div className="space-y-4">
            {recentMovements.map((movement) => {
              const isEntrada = movement.tipo === "entrada";
              const Icon = isEntrada ? TrendingUp : TrendingDown;
              const colorClass = isEntrada ? "text-chart-2" : "text-chart-3";
              const bgColorClass = isEntrada ? "bg-chart-2/10" : "bg-chart-3/10";
              
              return (
                <div 
                  key={movement.id} 
                  className="flex items-center justify-between p-3 border rounded-lg hover-elevate"
                  data-testid={`movement-${movement.id}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-md ${bgColorClass}`}>
                      <Icon className={`h-4 w-4 ${colorClass}`} />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium" data-testid={`movement-produto-${movement.id}`}>
                        {movement.produtoCodigo} - {movement.produtoNome}
                      </div>
                      <div className="text-sm text-muted-foreground flex items-center gap-2">
                        <span data-testid={`movement-data-${movement.id}`}>
                          {format(movement.data, "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                        </span>
                        {movement.fornecedor && (
                          <span className="text-xs">
                            • Fornecedor: {movement.fornecedor}
                          </span>
                        )}
                      </div>
                      {movement.observacao && (
                        <div className="text-xs text-muted-foreground mt-1 truncate max-w-sm">
                          {movement.observacao}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <Badge 
                      variant={isEntrada ? "default" : "secondary"}
                      className="mb-1"
                      data-testid={`movement-tipo-${movement.id}`}
                    >
                      {isEntrada ? "Entrada" : "Saída"}
                    </Badge>
                    <div 
                      className={`text-lg font-bold ${colorClass}`}
                      data-testid={`movement-quantidade-${movement.id}`}
                    >
                      {isEntrada ? "+" : "-"}{movement.quantidade}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}