import { ThemeToggle } from '../theme-toggle';
import { ThemeProvider } from '../theme-provider';

export default function ThemeToggleExample() {
  return (
    <ThemeProvider>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Alternador de Tema</h2>
          <ThemeToggle />
        </div>
        <p className="text-muted-foreground">Clique no botão acima para alternar entre tema claro e escuro.</p>
      </div>
    </ThemeProvider>
  );
}