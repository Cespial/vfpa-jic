"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { SubjectDefinition } from "@/types/faculty-cost";
import { AdminStaffMember } from "@/types/admin-cost";
import { BudgetConcept } from "@/types/indirect-expenses";
import { InvestmentItem } from "@/types/investment";
import { VFPAStudyOutput } from "@/types/study-output";
import { ProgramParams } from "@/types/study-input";
import { EnrollmentInput } from "@/types/enrollment";
import { CONSTANTS } from "@/data/constants";
import { BUDGET_CONCEPTS } from "@/data/budget-concepts";

interface VFPAState {
  // Navigation
  currentStep: number;

  // Step 1: Study Plan
  studyPlan: SubjectDefinition[];

  // Step 2: Program
  programParams: ProgramParams;

  // Step 3: Enrollment
  enrollmentParams: EnrollmentInput;

  // Step 4: Admin Staff
  adminStaff: AdminStaffMember[];

  // Step 5: Indirect Expenses
  gastosIndirectos: {
    totalEgresosJIC: number;
    totalProgramas: number;
    conceptos: BudgetConcept[];
  };

  // Step 6: Investments
  investmentItems: InvestmentItem[];

  // Results
  results: VFPAStudyOutput | null;

  // Config
  config: {
    excelCompatMode: boolean;
  };

  // Actions
  setCurrentStep: (step: number) => void;
  setStudyPlan: (plan: SubjectDefinition[]) => void;
  setProgramParams: (params: Partial<ProgramParams>) => void;
  setEnrollmentParams: (params: Partial<EnrollmentInput>) => void;
  setAdminStaff: (staff: AdminStaffMember[]) => void;
  setGastosIndirectos: (gastos: Partial<VFPAState["gastosIndirectos"]>) => void;
  setInvestmentItems: (items: InvestmentItem[]) => void;
  setResults: (results: VFPAStudyOutput | null) => void;
  setExcelCompatMode: (mode: boolean) => void;
  reset: () => void;
}

const defaultProgramParams: ProgramParams = {
  nombre: "",
  facultad: "",
  ubicacion: "medellin",
  modalidad: "presencial",
  creditos: 0,
  duracionSemestres: 6,
  nivelFormacion: "tecnologia",
  anoInicio: new Date().getFullYear(),
};

const defaultEnrollmentParams: EnrollmentInput = {
  estudiantesPrimeraCohorte: 40,
  periodicidad: "semestral",
  duracionSemestres: 6,
  tasaDesercion: 0.07,
  tasaGraduacion: 0.75,
  pctMatricula0: 0.33,
};

const defaultGastosIndirectos = {
  totalEgresosJIC: CONSTANTS.TOTAL_EGRESOS_JIC,
  totalProgramas: CONSTANTS.TOTAL_PROGRAMAS_JIC,
  conceptos: BUDGET_CONCEPTS.map((c) => ({
    codigo: c.codigo,
    nombre: c.nombre,
    porcentajeHistorico: c.porcentajeHistorico,
    aplicaInfraestructura: c.aplicaInfraestructura,
    selected: c.defaultSelected,
  })),
};

export const useVFPAStore = create<VFPAState>()(
  persist(
    (set) => ({
      currentStep: 0,
      studyPlan: [],
      programParams: defaultProgramParams,
      enrollmentParams: defaultEnrollmentParams,
      adminStaff: [],
      gastosIndirectos: defaultGastosIndirectos,
      investmentItems: [],
      results: null,
      config: { excelCompatMode: false },

      setCurrentStep: (step) => set({ currentStep: step }),

      setStudyPlan: (plan) => set({ studyPlan: plan }),

      setProgramParams: (params) =>
        set((state) => ({
          programParams: { ...state.programParams, ...params },
        })),

      setEnrollmentParams: (params) =>
        set((state) => ({
          enrollmentParams: { ...state.enrollmentParams, ...params },
        })),

      setAdminStaff: (staff) => set({ adminStaff: staff }),

      setGastosIndirectos: (gastos) =>
        set((state) => ({
          gastosIndirectos: { ...state.gastosIndirectos, ...gastos },
        })),

      setInvestmentItems: (items) => set({ investmentItems: items }),

      setResults: (results) => set({ results }),

      setExcelCompatMode: (mode) =>
        set({ config: { excelCompatMode: mode } }),

      reset: () =>
        set({
          currentStep: 0,
          studyPlan: [],
          programParams: defaultProgramParams,
          enrollmentParams: defaultEnrollmentParams,
          adminStaff: [],
          gastosIndirectos: defaultGastosIndirectos,
          investmentItems: [],
          results: null,
          config: { excelCompatMode: false },
        }),
    }),
    {
      name: "vfpa-storage",
    }
  )
);
