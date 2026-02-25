"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { InputField } from "@/components/form/InputField";
import { CTAButton } from "@/components/form/CTAButton";
import { createClient } from "@/lib/supabase";
import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

const EASE_STANDARD = [0.25, 0.1, 0.25, 1] as const;

function AuthSideVisual() {
  return (
    <div className="relative hidden lg:block">
      <Image
        src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80"
        alt="Capsa packaging premium"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-anthracite/60" />
      <div className="absolute bottom-[var(--space-4)] left-[var(--space-4)] right-[var(--space-4)] text-ceramic">
        <p className="font-heading text-2xl font-bold">
          Votre espace partenaire.
        </p>
        <p className="mt-1 text-[14px] text-ceramic/70">
          Suivez vos commandes, analysez votre impact et configurez vos
          designs.
        </p>
      </div>
    </div>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnUrl = searchParams.get("returnUrl") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(
        authError.message === "Invalid login credentials"
          ? "Email ou mot de passe incorrect."
          : authError.message
      );
      setLoading(false);
      return;
    }

    router.push(returnUrl);
  };

  return (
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
            Connexion Partenaire
          </h1>
          <p className="mt-[var(--space-1)] text-[14px] text-slate">
            Accédez à votre espace de suivi et d&apos;analytics.
          </p>
        </motion.div>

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

          <InputField
            label="Mot de passe"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />

          <div className="flex justify-end">
            <Link
              href="/auth/reset"
              className="text-[12px] font-medium text-sage hover:underline"
            >
              Mot de passe oublié ?
            </Link>
          </div>

          <CTAButton
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            loading={loading}
          >
            Se connecter
          </CTAButton>

          <p className="text-center text-[13px] text-slate">
            Pas encore partenaire ?{" "}
            <Link
              href="/auth/register"
              className="font-medium text-sage hover:underline"
            >
              Créer un compte
            </Link>
          </p>
        </motion.form>
      </div>
    </div>
  );
}

export function LoginClient() {
  return (
    <>
      <Navbar />
      <div className="grid min-h-screen lg:grid-cols-2">
        <Suspense>
          <LoginForm />
        </Suspense>
        <AuthSideVisual />
      </div>
      <Footer />
    </>
  );
}
