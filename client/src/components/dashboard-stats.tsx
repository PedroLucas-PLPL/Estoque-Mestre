import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, TrendingDown, TrendingUp, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface DashboardStatsProps {
  totalProducts: number;
  lowStockProducts: number;
  totalEntries: number;
  totalExits: number;
}

export function DashboardStats({
  totalProducts,
  lowStockProducts,
  totalEntries,
  totalExits,
}: DashboardStatsProps) {
  const stats = [
    {
      title: "Total de Produtos",
      value: totalProducts,
      icon: Package,
      color: "text-primary",
      bgColor: "bg-primary/10",
      testId: "stat-total-products"
    },
    {
      title: "Estoque Baixo",
      value: lowStockProducts,
      icon: AlertTriangle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      testId: "stat-low-stock"
    },
    {
      title: "Entradas do Mês",
      value: totalEntries,
      icon: TrendingUp,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
      testId: "stat-entries"
    },
    {
      title: "Saídas do Mês",
      value: totalExits,
      icon: TrendingDown,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
      testId: "stat-exits"
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title} data-testid={stat.testId}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-md ${stat.bgColor}`}>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold" data-testid={`${stat.testId}-value`}>
                  {stat.value}
                </div>
                {stat.title === "Estoque Baixo" && stat.value > 0 && (
                  <Badge variant="destructive" className="text-xs">
                    Atenção
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}