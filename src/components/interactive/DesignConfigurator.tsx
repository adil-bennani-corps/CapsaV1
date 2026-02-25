"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { FileUploader } from "@/components/form/FileUploader";
import { Check } from "lucide-react";

const colors = [
  { name: "Anthracite", value: "#2F3E46" },
  { name: "Céramique", value: "#F4F1EB" },
  { name: "Sauge", value: "#A3B18A" },
  { name: "Néon", value: "#B2FF59" },
  { name: "Terracotta", value: "#E76F51" },
  { name: "Océan", value: "#2563EB" },
  { name: "Blush", value: "#F9A8D4" },
  { name: "Charcoal", value: "#354F52" },
];

const materials = [
  { id: "kraft", label: "Kraft Premium", desc: "Papier recyclé haute résistance" },
  { id: "coton", label: "Coton Bio", desc: "Toile 100% coton organique" },
  { id: "rpet", label: "rPET", desc: "Plastique recyclé post-consommation" },
  { id: "non-tisse", label: "Non-tissé", desc: "Polypropylène durable" },
] as const;

const finishes = [
  { id: "mat", label: "Mat" },
  { id: "brillant", label: "Brillant" },
  { id: "soft-touch", label: "Soft-Touch" },
] as const;

interface DesignConfiguratorProps {
  onConfigChange?: (config: {
    primaryColor: string;
    secondaryColor: string;
    material: string;
    finish: string;
    logoFile: File | null;
  }) => void;
}

export function DesignConfigurator({ onConfigChange }: DesignConfiguratorProps) {
  const [primaryColor, setPrimaryColor] = useState(colors[0].value);
  const [secondaryColor, setSecondaryColor] = useState(colors[3].value);
  const [material, setMaterial] = useState<string>("kraft");
  const [finish, setFinish] = useState<string>("mat");
  const [logoFile, setLogoFile] = useState<File | null>(null);

  const notifyChange = (overrides: Record<string, unknown> = {}) => {
    onConfigChange?.({
      primaryColor,
      secondaryColor,
      material,
      finish,
      logoFile,
      ...overrides,
    });
  };

  return (
    <div className="space-y-[var(--space-5)]">
      <div>
        <h3 className="mb-[var(--space-2)] font-heading text-lg font-bold text-anthracite">
          Couleur principale
        </h3>
        <div className="flex flex-wrap gap-[var(--space-1)]">
          {colors.map((c) => (
            <button
              key={c.value}
              onClick={() => {
                setPrimaryColor(c.value);
                notifyChange({ primaryColor: c.value });
              }}
              className={cn(
                "touch-target relative h-10 w-10 rounded-full border-2 transition-transform duration-[var(--duration-fast)] hover:scale-110",
                primaryColor === c.value
                  ? "border-neon scale-110"
                  : "border-transparent"
              )}
              style={{ backgroundColor: c.value }}
              title={c.name}
            >
              {primaryColor === c.value && (
                <Check
                  size={16}
                  className="absolute inset-0 m-auto text-white mix-blend-difference"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-[var(--space-2)] font-heading text-lg font-bold text-anthracite">
          Couleur secondaire
        </h3>
        <div className="flex flex-wrap gap-[var(--space-1)]">
          {colors.map((c) => (
            <button
              key={c.value}
              onClick={() => {
                setSecondaryColor(c.value);
                notifyChange({ secondaryColor: c.value });
              }}
              className={cn(
                "touch-target relative h-10 w-10 rounded-full border-2 transition-transform duration-[var(--duration-fast)] hover:scale-110",
                secondaryColor === c.value
                  ? "border-neon scale-110"
                  : "border-transparent"
              )}
              style={{ backgroundColor: c.value }}
              title={c.name}
            >
              {secondaryColor === c.value && (
                <Check
                  size={16}
                  className="absolute inset-0 m-auto text-white mix-blend-difference"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-[var(--space-2)] font-heading text-lg font-bold text-anthracite">
          Matériau
        </h3>
        <div className="grid grid-cols-2 gap-[var(--space-1)]">
          {materials.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setMaterial(m.id);
                notifyChange({ material: m.id });
              }}
              className={cn(
                "rounded-[var(--radius-md)] border p-[var(--space-2)] text-left transition-all duration-[var(--duration-fast)]",
                material === m.id
                  ? "border-sage bg-sage/8"
                  : "border-anthracite/8 bg-off-white hover:border-anthracite/20"
              )}
            >
              <span className="text-[14px] font-bold text-anthracite">
                {m.label}
              </span>
              <p className="mt-0.5 text-[12px] text-slate">{m.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-[var(--space-2)] font-heading text-lg font-bold text-anthracite">
          Finition
        </h3>
        <div className="flex gap-[var(--space-1)]">
          {finishes.map((f) => (
            <button
              key={f.id}
              onClick={() => {
                setFinish(f.id);
                notifyChange({ finish: f.id });
              }}
              className={cn(
                "rounded-full border px-[var(--space-3)] py-[10px] text-[14px] font-bold transition-all duration-[var(--duration-fast)]",
                finish === f.id
                  ? "border-neon bg-neon text-anthracite"
                  : "border-anthracite/8 text-anthracite hover:border-anthracite/20"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <FileUploader
        onFileSelect={(file) => {
          setLogoFile(file);
          notifyChange({ logoFile: file });
        }}
      />

      <div className="rounded-[var(--radius-lg)] border border-anthracite/8 bg-off-white p-[var(--space-4)]">
        <h3 className="mb-[var(--space-3)] font-heading text-lg font-bold text-anthracite">
          Prévisualisation
        </h3>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${primaryColor}-${secondaryColor}-${material}-${finish}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="mx-auto flex aspect-[3/4] w-full max-w-xs items-center justify-center rounded-[var(--radius-lg)] border-2"
            style={{
              backgroundColor: primaryColor,
              borderColor: secondaryColor,
            }}
          >
            <div className="space-y-[var(--space-2)] text-center">
              {logoFile ? (
                <img
                  src={URL.createObjectURL(logoFile)}
                  alt="Logo"
                  className="mx-auto h-20 w-20 rounded-[var(--radius-md)] object-contain"
                  style={{ backgroundColor: `${secondaryColor}33` }}
                />
              ) : (
                <div
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-[var(--radius-md)] font-heading text-2xl font-bold"
                  style={{
                    backgroundColor: `${secondaryColor}33`,
                    color: secondaryColor,
                  }}
                >
                  ?
                </div>
              )}
              <p
                className="text-[12px] font-medium"
                style={{ color: secondaryColor }}
              >
                Votre marque ici
              </p>
              <p
                className="text-[10px] opacity-60"
                style={{ color: secondaryColor }}
              >
                {materials.find((m) => m.id === material)?.label} —{" "}
                {finishes.find((f) => f.id === finish)?.label}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
