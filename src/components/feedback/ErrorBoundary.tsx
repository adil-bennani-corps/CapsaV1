"use client";

import { Component, type ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { CTAButton } from "@/components/form/CTAButton";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-[var(--radius-lg)] border border-error/20 bg-error/5 p-[var(--space-4)] text-center">
            <AlertCircle size={32} className="mb-[var(--space-2)] text-error" />
            <h3 className="font-heading text-lg font-bold text-anthracite">
              Quelque chose s&apos;est mal passé
            </h3>
            <p className="mt-[var(--space-1)] text-[14px] text-slate">
              Une erreur inattendue est survenue. Veuillez réessayer.
            </p>
            <CTAButton
              variant="outline"
              size="sm"
              className="mt-[var(--space-2)]"
              onClick={() => this.setState({ hasError: false })}
            >
              Réessayer
            </CTAButton>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
