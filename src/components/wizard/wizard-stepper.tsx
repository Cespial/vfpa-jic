"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export interface WizardStep {
  id: number;
  title: string;
  description: string;
}

interface WizardStepperProps {
  steps: WizardStep[];
  currentStep: number;
  onStepClick: (step: number) => void;
}

export function WizardStepper({ steps, currentStep, onStepClick }: WizardStepperProps) {
  return (
    <nav className="space-y-1">
      {steps.map((step) => {
        const isCompleted = step.id < currentStep;
        const isCurrent = step.id === currentStep;

        return (
          <button
            key={step.id}
            onClick={() => onStepClick(step.id)}
            className={cn(
              "w-full flex items-start gap-3 px-3 py-2.5 rounded-lg text-left transition-colors",
              isCurrent && "bg-green-50 border border-green-200",
              isCompleted && "hover:bg-gray-50",
              !isCurrent && !isCompleted && "opacity-60"
            )}
          >
            <div
              className={cn(
                "flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mt-0.5",
                isCurrent && "bg-green-700 text-white",
                isCompleted && "bg-green-100 text-green-700",
                !isCurrent && !isCompleted && "bg-gray-200 text-gray-500"
              )}
            >
              {isCompleted ? <Check className="h-4 w-4" /> : step.id + 1}
            </div>
            <div>
              <p
                className={cn(
                  "text-sm font-medium",
                  isCurrent && "text-green-800",
                  !isCurrent && "text-gray-700"
                )}
              >
                {step.title}
              </p>
              <p className="text-xs text-gray-500">{step.description}</p>
            </div>
          </button>
        );
      })}
    </nav>
  );
}
