# Design Guidelines - Sistema de Controle de Estoque

## Design Approach: Design System (Utility-Focused)
**Selected System:** Material Design with Portuguese localization
**Justification:** Inventory management is utility-focused, requiring clear data visualization, efficient workflows, and consistent interaction patterns. Material Design provides excellent components for tables, forms, and dashboards.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Light Mode: 25 85% 47% (deep blue-green for trust/reliability)
- Dark Mode: 25 65% 35% (muted blue-green)

**Secondary Colors:**
- Light Mode: 220 15% 96% (cool gray backgrounds)
- Dark Mode: 220 15% 12% (dark gray backgrounds)

**Status Colors:**
- Success: 142 76% 36% (green for healthy stock)
- Warning: 38 92% 50% (amber for low stock alerts)
- Error: 0 84% 60% (red for out of stock)

### B. Typography
**Primary Font:** Inter (via Google Fonts CDN)
- Headers: 600-700 weight
- Body text: 400-500 weight
- Data/numbers: 500 weight (tabular nums)

**Font Sizes:**
- Page titles: text-2xl
- Section headers: text-lg
- Body/forms: text-base
- Table data: text-sm

### C. Layout System
**Spacing Units:** Tailwind spacing of 2, 4, 6, and 8
- Component padding: p-4, p-6
- Section margins: m-6, m-8
- Element spacing: gap-4, space-y-2

**Grid System:**
- Main layout: 12-column grid with sidebar
- Card layouts: grid-cols-1 md:grid-cols-2 xl:grid-cols-3
- Table layouts: Full-width responsive tables

### D. Component Library

**Navigation:**
- Sidebar navigation with collapsible sections
- Breadcrumb navigation for deep pages
- Tab navigation for related views (Entradas/Saídas)

**Data Display:**
- Material-style cards for product summaries
- Responsive tables with sorting/filtering
- Progress indicators for stock levels
- Badge components for status (Em Estoque/Baixo/Esgotado)

**Forms:**
- Floating label inputs (Material style)
- Date pickers for movimentação
- Number inputs with increment controls
- Select dropdowns for categorias/fornecedores

**Alerts & Feedback:**
- Toast notifications for actions
- Alert banners for low stock warnings
- Loading states with skeleton screens
- Empty states with helpful messaging

**Dashboard Elements:**
- KPI cards showing total products, low stock count
- Quick action buttons (Cadastrar Produto, Nova Entrada)
- Recent activity timeline
- Stock level charts/indicators

### E. Portuguese Localization
**UI Text Standards:**
- Action buttons: "Cadastrar", "Editar", "Excluir", "Salvar"
- Navigation: "Produtos", "Entradas", "Saídas", "Relatórios"
- Status labels: "Em Estoque", "Estoque Baixo", "Esgotado"
- Form labels: "Nome do Produto", "Código", "Estoque Mínimo"

**Content Hierarchy:**
- Dashboard as landing page with overview cards
- Clear section separation with consistent headers
- Logical flow: Cadastro → Movimentação → Relatórios

## Layout Structure
**Main Layout:** Sidebar + main content area
**Page Types:**
- Dashboard: Card-based overview with quick actions
- Lists: Table-based with search/filter toolbar
- Forms: Single-column with clear field grouping
- Reports: Combination of filters + data visualization

This system prioritizes efficiency and clarity for inventory management tasks while maintaining a professional, trustworthy appearance appropriate for business software.