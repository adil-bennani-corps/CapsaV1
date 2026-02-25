"use client";

import { useState, type FormEvent } from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { InputField } from "@/components/form/InputField";
import { CTAButton } from "@/components/form/CTAButton";
import { createClient } from "@/lib/supabase";
import { motion } from "framer-motion";
import { AlertTriangle, Mail } from "lucide-react";
import Link from "next/link";

const EASE_STANDARD = [0.25, 0.1, 0.25, 1] as const;

export function ResetClient() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email,
      { redirectTo: `${window.location.origin}/auth/reset` }
    );

    if (resetError) {
      setError(resetError.message);
      setLoading(false);
      return;
    }

    setSent(true);
    setLoading(false);
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-ceramic pt-28">
        <div className="mx-auto max-w-md px-[var(--space-3)] py-[var(--space-6)]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease: EASE_STANDARD }}
            className="text-center"
          >
            <Link
              href="/"
              className="font-heading text-3xl font-bold text-anthracite"
            >
              CAPSA
            </Link>
            <h1 className="mt-[var(--space-4)] font-heading text-2xl font-bold text-anthracite">
              Mot de passe oublié
            </h1>
            <p className="mt-[var(--space-1)] text-[14px] text-slate">
              Entrez votre email et nous vous enverrons un lien de
              réinitialisation.
            </p>
          </motion.div>

          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-[var(--space-4)] flex flex-col items-center gap-[var(--space-2)] rounded-[var(--radius-lg)] border border-sage/20 bg-sage/5 p-[var(--space-4)] text-center"
            >
              <Mail size={48} className="text-sage" />
              <h2 className="font-heading text-xl font-bold text-anthracite">
                Email envoyé
              </h2>
              <p className="text-[14px] text-slate">
                Si un compte existe pour <strong>{email}</strong>, vous
                recevrez un lien de réinitialisation sous quelques minutes.
              </p>
              <Link href="/auth/login">
                <CTAButton variant="ghost">Retour à la connexion</CTAButton>
              </Link>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, ease: EASE_STANDARD }}
              onSubmit={handleSubmit}
              className="mt-[var(--space-4)] space-y-[var(--space-3)] rounded-[var(--radius-lg)] border border-anthracite/8 bg-off-white p-[var(--space-4)]"
            >
              {error && (
                <div className="flex items-center gap-2 rounded-[var(--radius-md)] border border-error/20 bg-error/5 p-[var(--space-2)]">
                  <AlertTriangle size={16} className="text-error" />
                  <p className="text-[13px] text-error">{error}</p>
                </div>
              )}

              <InputField
                label="Email"
                type="email"
                placeholder="vous@franchise.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />

              <CTAButton
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                loading={loading}
              >
                Envoyer le lien
              </CTAButton>

              <p className="text-center text-[13px] text-slate">
                <Link
                  href="/auth/login"
                  className="font-medium text-sage hover:underline"
                >
                  Retour à la connexion
                </Link>
              </p>
            </motion.form>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}
