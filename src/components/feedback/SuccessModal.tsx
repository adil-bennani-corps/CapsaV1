"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { CTAButton } from "@/components/form/CTAButton";

interface SuccessModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  ctaLabel?: string;
  onCta?: () => void;
}

export function SuccessModal({
  open,
  onClose,
  title = "Demande envoyée !",
  message = "Notre équipe vous contactera sous 24h pour discuter de votre projet.",
  ctaLabel = "Parfait",
  onCta,
}: SuccessModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(v) => !v && onClose()}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-anthracite/50 backdrop-blur-sm"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const }}
                className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-[var(--radius-lg)] bg-off-white p-[var(--space-4)] shadow-[0_24px_64px_rgba(47,62,70,0.2)]"
              >
                <Dialog.Close className="absolute right-[var(--space-2)] top-[var(--space-2)] touch-target rounded-[var(--radius-sm)] p-1 transition-colors duration-[var(--duration-fast)] hover:bg-ceramic-dark">
                  <X size={18} />
                </Dialog.Close>

                <div className="flex flex-col items-center text-center">
                  <div className="mb-[var(--space-2)] flex h-16 w-16 items-center justify-center rounded-full bg-sage/15">
                    <CheckCircle2 size={32} className="text-sage" />
                  </div>
                  <Dialog.Title className="font-heading text-2xl font-bold text-anthracite">
                    {title}
                  </Dialog.Title>
                  <Dialog.Description className="mt-[var(--space-1)] text-[14px] leading-relaxed text-slate">
                    {message}
                  </Dialog.Description>
                  <CTAButton
                    variant="primary"
                    size="lg"
                    className="mt-[var(--space-3)]"
                    onClick={onCta || onClose}
                  >
                    {ctaLabel}
                  </CTAButton>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
