import { DashboardStats } from '../dashboard-stats';

export default function DashboardStatsExample() {
  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-4">Estatísticas do Dashboard</h2>
      <DashboardStats
        totalProducts={156}
        lowStockProducts={8}
        totalEntries={45}
        totalExits={32}
      />
    </div>
  );
}