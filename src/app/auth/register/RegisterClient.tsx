"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { InputField } from "@/components/form/InputField";
import { CTAButton } from "@/components/form/CTAButton";
import { createClient } from "@/lib/supabase";
import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const EASE_STANDARD = [0.25, 0.1, 0.25, 1] as const;

function AuthSideVisual() {
  return (
    <div className="relative hidden lg:block">
      <Image
        src="https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80"
        alt="Capsa packaging lifestyle"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-anthracite/60" />
      <div className="absolute bottom-[var(--space-4)] left-[var(--space-4)] right-[var(--space-4)] text-ceramic">
        <p className="font-heading text-2xl font-bold">
          Rejoignez les marques visionnaires.
        </p>
        <p className="mt-1 text-[14px] text-ceramic/70">
          Transformez chaque interaction client en moment de marque avec
          Capsa.
        </p>
      </div>
    </div>
  );
}

export function RegisterClient() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    company: "",
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const update = (field: string, value: string) =>
    setFormData((p) => ({ ...p, [field]: value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }
    if (formData.password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const { error: authError } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      options: {
        data: { company: formData.company, full_name: formData.name },
      },
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <div className="grid min-h-screen lg:grid-cols-2">
      <div className="bg-ceramic pt-28">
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
              Devenir Partenaire
            </h1>
            <p className="mt-[var(--space-1)] text-[14px] text-slate">
              Créez votre compte pour accéder au Studio et au suivi logistique.
            </p>
          </motion.div>

          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-[var(--space-4)] flex flex-col items-center gap-[var(--space-2)] rounded-[var(--radius-lg)] border border-sage/20 bg-sage/5 p-[var(--space-4)] text-center"
            >
              <CheckCircle2 size={48} className="text-sage" />
              <h2 className="font-heading text-xl font-bold text-anthracite">
                Inscription réussie !
              </h2>
              <p className="text-[14px] text-slate">
                Un email de confirmation a été envoyé à{" "}
                <strong>{formData.email}</strong>. Vérifiez votre boîte de
                réception pour activer votre compte.
              </p>
              <CTAButton
                variant="primary"
                onClick={() => router.push("/auth/login")}
              >
                Se connecter
              </CTAButton>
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
                label="Nom de l'entreprise / franchise"
                placeholder="Ma Franchise SAS"
                value={formData.company}
                onChange={(e) => update("company", e.target.value)}
              />
              <InputField
                label="Nom complet"
                placeholder="Jean Dupont"
                value={formData.name}
                onChange={(e) => update("name", e.target.value)}
              />
              <InputField
                label="Email professionnel"
                type="email"
                placeholder="vous@franchise.com"
                value={formData.email}
                onChange={(e) => update("email", e.target.value)}
                autoComplete="email"
              />
              <InputField
                label="Mot de passe"
                type="password"
                placeholder="Min. 8 caractères"
                value={formData.password}
                onChange={(e) => update("password", e.target.value)}
                autoComplete="new-password"
              />
              <InputField
                label="Confirmer le mot de passe"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) => update("confirmPassword", e.target.value)}
                autoComplete="new-password"
              />

              <CTAButton
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                loading={loading}
              >
                Créer mon compte
              </CTAButton>

              <p className="text-center text-[13px] text-slate">
                Déjà partenaire ?{" "}
                <Link
                  href="/auth/login"
                  className="font-medium text-sage hover:underline"
                >
                  Se connecter
                </Link>
              </p>
            </motion.form>
          )}
        </div>
      </div>
      <AuthSideVisual />
      </div>

      <Footer />
    </>
  );
}
