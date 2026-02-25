"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface Step {
  id: string;
  label: string;
}

interface FormStepperProps {
  steps: Step[];
  currentStep: number;
  className?: string;
}

export function FormStepper({ steps, currentStep, className }: FormStepperProps) {
  return (
    <nav aria-label="Étapes du formulaire" className={cn("w-full", className)}>
      <ol className="flex items-center">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;

          return (
            <li key={step.id} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-[var(--space-1)]">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full text-[14px] font-bold transition-all duration-[var(--duration-normal)]",
                    isCompleted && "bg-sage text-ceramic",
                    isCurrent && "bg-anthracite text-ceramic ring-4 ring-anthracite/10",
                    !isCompleted && !isCurrent && "bg-ceramic-dark text-slate"
                  )}
                >
                  {isCompleted ? <Check size={18} /> : index + 1}
                </div>
                <span
                  className={cn(
                    "text-[12px] font-medium",
                    isCurrent ? "text-anthracite" : "text-slate"
                  )}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "mx-2 h-0.5 flex-1 transition-colors duration-[var(--duration-normal)]",
                    isCompleted ? "bg-sage" : "bg-ceramic-dark"
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
