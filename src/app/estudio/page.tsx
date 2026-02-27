"use client";

import { useVFPAStore } from "@/store/vfpa-store";
import { WizardShell } from "@/components/wizard/wizard-shell";
import { StepPlanEstudios } from "@/components/wizard/step-plan-estudios";
import { StepPrograma } from "@/components/wizard/step-programa";
import { StepMatricula } from "@/components/wizard/step-matricula";
import { StepPersonal } from "@/components/wizard/step-personal";
import { StepGastosIndirectos } from "@/components/wizard/step-gastos-indirectos";
import { StepInversiones } from "@/components/wizard/step-inversiones";
import { StepCalcular } from "@/components/wizard/step-calcular";
import { WizardStep } from "@/components/wizard/wizard-stepper";

const STEPS: WizardStep[] = [
  { id: 0, title: "Plan de Estudios", description: "Asignaturas y docentes" },
  { id: 1, title: "Programa", description: "Datos generales" },
  { id: 2, title: "Matrícula", description: "Estudiantes y deserción" },
  { id: 3, title: "Personal", description: "Staff administrativo" },
  { id: 4, title: "Gastos Indirectos", description: "Conceptos presupuestales" },
  { id: 5, title: "Inversiones", description: "Opcional" },
  { id: 6, title: "Calcular", description: "Ejecutar estudio" },
];

const STEP_COMPONENTS = [
  StepPlanEstudios,
  StepPrograma,
  StepMatricula,
  StepPersonal,
  StepGastosIndirectos,
  StepInversiones,
  StepCalcular,
];

export default function EstudioPage() {
  const { currentStep, setCurrentStep } = useVFPAStore();

  const StepComponent = STEP_COMPONENTS[currentStep] || StepPlanEstudios;

  return (
    <WizardShell
      steps={STEPS}
      currentStep={currentStep}
      onStepChange={setCurrentStep}
    >
      <StepComponent />
    </WizardShell>
  );
}
