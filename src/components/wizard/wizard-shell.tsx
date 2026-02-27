"use client";

import { ReactNode } from "react";
import { WizardStepper, WizardStep } from "./wizard-stepper";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface WizardShellProps {
  steps: WizardStep[];
  currentStep: number;
  onStepChange: (step: number) => void;
  children: ReactNode;
  canProceed?: boolean;
}

export function WizardShell({
  steps,
  currentStep,
  onStepChange,
  children,
  canProceed = true,
}: WizardShellProps) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-72 border-r bg-gray-50/50 p-6 flex-col">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-green-800">VFPA</h2>
          <p className="text-xs text-gray-500">Estudio de Viabilidad</p>
        </div>
        <WizardStepper
          steps={steps}
          currentStep={currentStep}
          onStepClick={onStepChange}
        />
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col">
        {/* Mobile step indicator */}
        <div className="lg:hidden border-b px-4 py-3 bg-gray-50">
          <p className="text-xs text-gray-500">
            Paso {currentStep + 1} de {steps.length}
          </p>
          <p className="text-sm font-medium">{steps[currentStep]?.title}</p>
        </div>

        <div className="flex-1 p-6 md:p-8 max-w-4xl w-full mx-auto">
          {children}
        </div>

        {/* Navigation */}
        <div className="border-t px-6 py-4 flex justify-between items-center">
          <Button
            variant="outline"
            onClick={() => onStepChange(currentStep - 1)}
            disabled={currentStep === 0}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Anterior
          </Button>

          <span className="text-sm text-gray-400 hidden sm:block">
            {currentStep + 1} / {steps.length}
          </span>

          {currentStep < steps.length - 1 ? (
            <Button
              onClick={() => onStepChange(currentStep + 1)}
              disabled={!canProceed}
              className="bg-green-700 hover:bg-green-800"
            >
              Siguiente
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <div />
          )}
        </div>
      </main>
    </div>
  );
}
