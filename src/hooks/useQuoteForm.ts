"use client";

import { useState, useCallback } from "react";
import { z } from "zod/v4";
import { useFormPersistence } from "./useFormPersistence";

export type QuoteStep =
  | "IDLE"
  | "COMPANY_INFO"
  | "VOLUME_SELECTION"
  | "DESIGN_UPLOAD"
  | "SUMMARY"
  | "SUBMITTING"
  | "SUCCESS"
  | "ERROR";

const STEP_ORDER: QuoteStep[] = [
  "COMPANY_INFO",
  "VOLUME_SELECTION",
  "DESIGN_UPLOAD",
  "SUMMARY",
];

const companyInfoSchema = z.object({
  name: z.string().min(2, "Minimum 2 caractères"),
  company: z.string().min(2, "Nom d'entreprise requis"),
  email: z.email("Email invalide"),
  phone: z.string().optional(),
  role: z.string().optional(),
});

const volumeSchema = z.object({
  monthlyVolume: z
    .number()
    .min(100, "Minimum 100 unités")
    .max(1_000_000, "Contactez notre équipe Grands Comptes"),
  locations: z.number().min(1, "Au moins 1 point de vente").optional(),
});

const designSchema = z.object({
  primaryColor: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Couleur invalide")
    .optional(),
  secondaryColor: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Couleur invalide")
    .optional(),
  material: z.enum(["kraft", "coton", "rpet", "non-tisse"]).optional(),
  finish: z.enum(["mat", "brillant", "soft-touch"]).optional(),
  logoFile: z.string().optional(),
  message: z.string().max(2000).optional(),
});

export interface QuoteFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  role: string;
  monthlyVolume: number;
  locations: number;
  primaryColor: string;
  secondaryColor: string;
  material: string;
  finish: string;
  logoFile: string;
  message: string;
}

const INITIAL_DATA: QuoteFormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  role: "",
  monthlyVolume: 1000,
  locations: 1,
  primaryColor: "#2F3E46",
  secondaryColor: "#A3B18A",
  material: "rpet",
  finish: "soft-touch",
  logoFile: "",
  message: "",
};

type StepErrors = Record<string, string>;

export function useQuoteForm() {
  const [step, setStep] = useState<QuoteStep>("COMPANY_INFO");
  const [formData, setFormData] = useState<QuoteFormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<StepErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { clear: clearPersistence } = useFormPersistence(
    "quote",
    formData,
    setFormData
  );

  const stepIndex = STEP_ORDER.indexOf(step);
  const progress =
    step === "SUCCESS"
      ? 100
      : step === "SUBMITTING"
        ? 95
        : stepIndex >= 0
          ? ((stepIndex + 1) / STEP_ORDER.length) * 100
          : 0;

  const validateCurrentStep = useCallback((): boolean => {
    setErrors({});

    try {
      if (step === "COMPANY_INFO") {
        companyInfoSchema.parse({
          name: formData.name,
          company: formData.company,
          email: formData.email,
          phone: formData.phone || undefined,
          role: formData.role || undefined,
        });
      } else if (step === "VOLUME_SELECTION") {
        volumeSchema.parse({
          monthlyVolume: formData.monthlyVolume,
          locations: formData.locations || undefined,
        });
      } else if (step === "DESIGN_UPLOAD") {
        designSchema.parse({
          primaryColor: formData.primaryColor || undefined,
          secondaryColor: formData.secondaryColor || undefined,
          material: formData.material || undefined,
          finish: formData.finish || undefined,
          logoFile: formData.logoFile || undefined,
          message: formData.message || undefined,
        });
      }
      return true;
    } catch (err) {
      if (err instanceof z.ZodError) {
        const fieldErrors: StepErrors = {};
        for (const issue of err.issues) {
          const key = issue.path.join(".");
          if (key && !fieldErrors[key]) {
            fieldErrors[key] = issue.message;
          }
        }
        setErrors(fieldErrors);
      }
      return false;
    }
  }, [step, formData]);

  const nextStep = useCallback(() => {
    if (!validateCurrentStep()) return;
    const idx = STEP_ORDER.indexOf(step);
    if (idx < STEP_ORDER.length - 1) {
      setStep(STEP_ORDER[idx + 1]);
    }
  }, [step, validateCurrentStep]);

  const prevStep = useCallback(() => {
    const idx = STEP_ORDER.indexOf(step);
    if (idx > 0) {
      setStep(STEP_ORDER[idx - 1]);
      setErrors({});
    }
  }, [step]);

  const goToStep = useCallback((target: QuoteStep) => {
    setStep(target);
    setErrors({});
  }, []);

  const updateField = useCallback(
    <K extends keyof QuoteFormData>(field: K, value: QuoteFormData[K]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    },
    []
  );

  const submit = useCallback(
    async (onSubmit: (data: QuoteFormData) => Promise<void>) => {
      if (!validateCurrentStep()) return;
      setStep("SUBMITTING");
      setSubmitError(null);

      try {
        await onSubmit(formData);
        setStep("SUCCESS");
        clearPersistence();
      } catch (err) {
        setStep("ERROR");
        setSubmitError(
          err instanceof Error
            ? err.message
            : "Une erreur est survenue. Veuillez réessayer."
        );
      }
    },
    [formData, validateCurrentStep, clearPersistence]
  );

  const reset = useCallback(() => {
    setFormData(INITIAL_DATA);
    setStep("COMPANY_INFO");
    setErrors({});
    setSubmitError(null);
    clearPersistence();
  }, [clearPersistence]);

  return {
    step,
    stepIndex,
    stepsTotal: STEP_ORDER.length,
    progress,
    formData,
    errors,
    submitError,
    isFirstStep: stepIndex === 0,
    isLastStep: step === "SUMMARY",
    isSubmitting: step === "SUBMITTING",
    isSuccess: step === "SUCCESS",
    isError: step === "ERROR",
    canGoNext:
      STEP_ORDER.includes(step) && STEP_ORDER.indexOf(step) < STEP_ORDER.length - 1,
    nextStep,
    prevStep,
    goToStep,
    updateField,
    submit,
    reset,
  } as const;
}
