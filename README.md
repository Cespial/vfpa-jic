# VFPA — Viabilidad Financiera de Programas Academicos

Herramienta de viabilidad financiera para el **Politecnico Colombiano Jaime Isaza Cadavid**. Automatiza el estudio de factibilidad de nuevos programas academicos con proyeccion a 24 semestres (12 anos), calculo de VPN, TIR, flujo de caja y analisis de sensibilidad.

**Live:** [vfpa-jic.vercel.app](https://vfpa-jic.vercel.app)

## Funcionalidades

- **Wizard de 7 pasos**: Plan de estudios, programa, matricula, personal administrativo, gastos indirectos, inversiones, calculo
- **Motor de calculo puro** (9 modulos): Proyeccion de matricula con desercion, ingresos por matricula ajustados por IPC, costos docentes (planta, ocasional, catedra), costos administrativos, gastos indirectos, inversiones, flujo de caja, VPN/TIR, sensibilidad
- **Dashboard interactivo de resultados**: Metricas financieras, veredicto de viabilidad, graficas de flujo de caja, ingresos vs costos, proyeccion estudiantil, tabla de sensibilidad (pesimista -25%, base, optimista +25%)
- **Importacion de Excel**: Carga de plan de estudios desde hojas de calculo existentes con mapeo de columnas
- **Exportacion**: Excel (workbook de 6 hojas via ExcelJS) y PDF profesional (jsPDF)
- **Modo compatibilidad Excel**: Reproduce los calculos del modelo legacy en hoja de calculo para validacion cruzada
- **100% client-side**: Sin backend ni base de datos — persistencia en localStorage via Zustand

## Stack

| Capa | Tecnologia |
|------|-----------|
| Framework | Next.js 16.1.6 (App Router) |
| UI | React 19, Tailwind CSS v4, shadcn/ui (19 componentes Radix) |
| State | Zustand 5 con persist middleware |
| Graficas | Recharts 3.7 |
| Validacion | Zod 4 |
| Excel I/O | SheetJS (lectura) + ExcelJS (escritura) |
| PDF | jsPDF + jspdf-autotable |
| Testing | Vitest 4 + Testing Library |
| Deploy | Vercel |

## Desarrollo Local

```bash
git clone https://github.com/Cespial/vfpa-jic.git
cd vfpa-jic
npm install
npm run dev
```

## Datos de Referencia

Datos estaticos actualizados anualmente en `src/data/`: escalas salariales, tarifas catedra, tarifas de matricula, salarios administrativos, catalogo de facultades, conceptos presupuestales y constantes del sistema (SMLMV = $1,423,500 COP, tasa social de descuento 12%).

Soporta tres sedes (Medellin, Rionegro, Apartado) y niveles de formacion desde Tecnica Profesional hasta Maestria.
