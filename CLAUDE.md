# VFPA - Viabilidad Financiera de Programas Académicos

## Quick Reference
- **Stack:** Next.js 16 App Router, TypeScript, Tailwind CSS v4, shadcn/ui, Zustand, Recharts, SheetJS, ExcelJS, jsPDF
- **No database** - pure calculation tool with localStorage persistence
- **Tests:** `npm run test` (vitest)
- **Build:** `npm run build`
- **Dev:** `npm run dev`

## Architecture
- `src/lib/calculations/` - 7 pure calculation modules + orchestrator (no side effects)
- `src/store/vfpa-store.ts` - Single Zustand store with persist middleware
- `src/data/` - Static reference data (salary scales, tuition rates, etc.) updated annually
- `src/types/` - All TypeScript interfaces
- `src/components/wizard/` - 7-step wizard UI
- `src/components/dashboard/` - Results dashboard with charts

## Calculation Pipeline
`Inputs → Enrollment + Tuition + FacultyCost → AdminCost + IndirectExpenses + Investment → CashFlow → Sensitivity → Output`

## Key Conventions
- All monetary values in Colombian Pesos (COP), no decimals
- 24 semesters projection window
- `excelCompatMode` toggle reproduces original Excel bugs for validation
- IPC (inflation) applied semestrally: `ipcAnual / 2`
- Social discount rate: 12% annual → ~5.83% semestral (geometric conversion)
