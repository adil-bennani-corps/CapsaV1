"use client";

import { useState, useMemo, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { GridSystem } from "@/components/layout/GridSystem";
import { CTAButton } from "@/components/form/CTAButton";
import { motion, AnimatePresence } from "framer-motion";
import {
  CATALOG,
  FORMAT_LABELS,
  MATERIAL_LABELS,
  FINISH_LABELS,
  type ProductFormat,
  type ProductMaterial,
  type ProductFinish,
  type CatalogProduct,
} from "@/lib/catalog-data";
import { Filter, X, ArrowUpDown, Sparkles, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const EASE_STANDARD = [0.25, 0.1, 0.25, 1] as const;

type SortOption = "price-asc" | "price-desc" | "thermal" | "name";

function ShimmerCard() {
  return (
    <div className="animate-pulse rounded-[var(--radius-lg)] border border-anthracite/5 bg-off-white">
      <div className="aspect-[4/3] rounded-t-[var(--radius-lg)] bg-ceramic-dark" />
      <div className="space-y-2 p-[var(--space-3)]">
        <div className="h-4 w-3/4 rounded bg-ceramic-dark" />
        <div className="h-3 w-full rounded bg-ceramic-dark" />
        <div className="h-3 w-1/2 rounded bg-ceramic-dark" />
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: CatalogProduct }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: EASE_STANDARD }}
      className="group overflow-hidden rounded-[var(--radius-lg)] border border-anthracite/8 bg-off-white transition-shadow duration-[var(--duration-normal)] hover:shadow-[0_8px_32px_rgba(47,62,70,0.1)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ceramic-dark">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute left-2 top-2 flex gap-1">
          {product.isNew && (
            <span className="flex items-center gap-1 rounded-full bg-neon px-2 py-0.5 text-[11px] font-bold text-anthracite">
              <Sparkles size={10} /> Nouveau
            </span>
          )}
          {product.isBestseller && (
            <span className="flex items-center gap-1 rounded-full bg-anthracite px-2 py-0.5 text-[11px] font-bold text-ceramic">
              <Star size={10} /> Best-seller
            </span>
          )}
        </div>
      </div>
      <div className="p-[var(--space-3)]">
        <h3 className="font-heading text-[16px] font-bold text-anthracite">
          {product.name}
        </h3>
        <p className="mt-1 text-[13px] leading-relaxed text-slate line-clamp-2">
          {product.description}
        </p>
        <div className="mt-[var(--space-2)] flex flex-wrap gap-[6px]">
          <span className="rounded-full bg-sage/10 px-2 py-0.5 text-[11px] font-medium text-sage">
            {product.thermalRetention} min
          </span>
          <span className="rounded-full bg-anthracite/5 px-2 py-0.5 text-[11px] font-medium text-anthracite">
            {MATERIAL_LABELS[product.material]}
          </span>
          <span className="rounded-full bg-anthracite/5 px-2 py-0.5 text-[11px] font-medium text-anthracite">
            {FINISH_LABELS[product.finish]}
          </span>
        </div>
        <div className="mt-[var(--space-2)] flex items-center justify-between border-t border-anthracite/5 pt-[var(--space-1)]">
          <div>
            <span className="font-heading text-lg font-bold text-anthracite">
              {product.priceFrom.toFixed(2)} €
            </span>
            <span className="text-[12px] text-slate">/unité dès {product.moq} u.</span>
          </div>
          <Link href="/studio">
            <CTAButton variant="ghost" size="sm">
              Configurer
            </CTAButton>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-[12px] font-medium transition-all duration-[var(--duration-fast)] ${
        active
          ? "border-sage bg-sage text-ceramic"
          : "border-anthracite/12 bg-off-white text-anthracite hover:border-sage/40"
      }`}
    >
      {label}
    </button>
  );
}

function CatalogueContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  const [formats, setFormats] = useState<Set<ProductFormat>>(() => {
    const param = searchParams.get("format");
    return param ? new Set(param.split(",") as ProductFormat[]) : new Set();
  });
  const [materials, setMaterials] = useState<Set<ProductMaterial>>(() => {
    const param = searchParams.get("material");
    return param
      ? new Set(param.split(",") as ProductMaterial[])
      : new Set();
  });
  const [finishes, setFinishes] = useState<Set<ProductFinish>>(() => {
    const param = searchParams.get("finish");
    return param ? new Set(param.split(",") as ProductFinish[]) : new Set();
  });
  const [sort, setSort] = useState<SortOption>(
    (searchParams.get("sort") as SortOption) || "price-asc"
  );

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  const syncURL = useCallback(
    (f: Set<ProductFormat>, m: Set<ProductMaterial>, fi: Set<ProductFinish>, s: SortOption) => {
      const params = new URLSearchParams();
      if (f.size) params.set("format", [...f].join(","));
      if (m.size) params.set("material", [...m].join(","));
      if (fi.size) params.set("finish", [...fi].join(","));
      if (s !== "price-asc") params.set("sort", s);
      const qs = params.toString();
      router.replace(`/catalogue${qs ? `?${qs}` : ""}`, { scroll: false });
    },
    [router]
  );

  const toggleFilter = useCallback(
    <T extends string>(set: Set<T>, setFn: (s: Set<T>) => void, value: T) => {
      const next = new Set(set);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      setFn(next);
      if (setFn === (setFormats as unknown)) syncURL(next as unknown as Set<ProductFormat>, materials, finishes, sort);
      else if (setFn === (setMaterials as unknown)) syncURL(formats, next as unknown as Set<ProductMaterial>, finishes, sort);
      else syncURL(formats, materials, next as unknown as Set<ProductFinish>, sort);
    },
    [formats, materials, finishes, sort, syncURL]
  );

  const handleSort = useCallback(
    (s: SortOption) => {
      setSort(s);
      syncURL(formats, materials, finishes, s);
    },
    [formats, materials, finishes, syncURL]
  );

  const clearAll = useCallback(() => {
    setFormats(new Set());
    setMaterials(new Set());
    setFinishes(new Set());
    setSort("price-asc");
    router.replace("/catalogue", { scroll: false });
  }, [router]);

  const hasFilters = formats.size > 0 || materials.size > 0 || finishes.size > 0;

  const filtered = useMemo(() => {
    let items = CATALOG.filter((p) => {
      if (formats.size && !formats.has(p.format)) return false;
      if (materials.size && !materials.has(p.material)) return false;
      if (finishes.size && !finishes.has(p.finish)) return false;
      return true;
    });

    switch (sort) {
      case "price-asc":
        items = items.sort((a, b) => a.priceFrom - b.priceFrom);
        break;
      case "price-desc":
        items = items.sort((a, b) => b.priceFrom - a.priceFrom);
        break;
      case "thermal":
        items = items.sort((a, b) => b.thermalRetention - a.thermalRetention);
        break;
      case "name":
        items = items.sort((a, b) => a.name.localeCompare(b.name, "fr"));
        break;
    }

    return items;
  }, [formats, materials, finishes, sort]);

  return (
    <div className="pt-28">
      <SectionContainer animate={false}>
        <Breadcrumbs items={[{ label: "Catalogue" }]} />
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl font-bold text-anthracite md:text-6xl"
          >
            Catalogue Formats &amp; Designs
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-[var(--space-3)] text-[18px] leading-[1.6] text-slate"
          >
            Explorez nos références. Filtrez par format, matériau ou finition
            pour trouver le packaging qui correspond à votre marque.
          </motion.p>
        </div>
      </SectionContainer>

      <SectionContainer>
        {/* Filters */}
        <div className="mb-[var(--space-4)] space-y-[var(--space-2)]">
          <div className="flex items-center gap-2 text-[14px] font-medium text-anthracite">
            <Filter size={16} />
            <span>Filtres</span>
            {hasFilters && (
              <button
                onClick={clearAll}
                className="ml-2 flex items-center gap-1 text-[12px] text-slate hover:text-error"
              >
                <X size={12} /> Effacer tout
              </button>
            )}
          </div>

          <div className="space-y-[var(--space-1)]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate">
              Format
            </p>
            <div className="flex flex-wrap gap-[6px]">
              {(Object.entries(FORMAT_LABELS) as [ProductFormat, string][]).map(
                ([key, label]) => (
                  <FilterChip
                    key={key}
                    label={label}
                    active={formats.has(key)}
                    onClick={() => toggleFilter(formats, setFormats, key)}
                  />
                )
              )}
            </div>
          </div>

          <div className="space-y-[var(--space-1)]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate">
              Matériau
            </p>
            <div className="flex flex-wrap gap-[6px]">
              {(
                Object.entries(MATERIAL_LABELS) as [ProductMaterial, string][]
              ).map(([key, label]) => (
                <FilterChip
                  key={key}
                  label={label}
                  active={materials.has(key)}
                  onClick={() => toggleFilter(materials, setMaterials, key)}
                />
              ))}
            </div>
          </div>

          <div className="space-y-[var(--space-1)]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate">
              Finition
            </p>
            <div className="flex flex-wrap gap-[6px]">
              {(Object.entries(FINISH_LABELS) as [ProductFinish, string][]).map(
                ([key, label]) => (
                  <FilterChip
                    key={key}
                    label={label}
                    active={finishes.has(key)}
                    onClick={() => toggleFilter(finishes, setFinishes, key)}
                  />
                )
              )}
            </div>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 border-t border-anthracite/5 pt-[var(--space-2)]">
            <ArrowUpDown size={14} className="text-slate" />
            <select
              value={sort}
              onChange={(e) => handleSort(e.target.value as SortOption)}
              className="rounded-[var(--radius-sm)] border border-anthracite/12 bg-off-white px-2 py-1 text-[12px] text-anthracite outline-none focus:border-sage"
            >
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
              <option value="thermal">Meilleure isolation</option>
              <option value="name">Nom A-Z</option>
            </select>
            <span className="text-[12px] text-slate">
              {filtered.length} résultat{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <GridSystem cols={3} gap="lg">
            {Array.from({ length: 6 }).map((_, i) => (
              <ShimmerCard key={i} />
            ))}
          </GridSystem>
        ) : filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-[var(--space-3)] py-[var(--space-8)] text-center"
          >
            <p className="text-[18px] font-medium text-anthracite">
              Aucun format ne correspond à vos filtres.
            </p>
            <p className="text-[14px] text-slate">
              Essayez la configuration sur-mesure pour un packaging
              entièrement personnalisé.
            </p>
            <div className="flex gap-[var(--space-2)]">
              <CTAButton variant="ghost" onClick={clearAll}>
                Réinitialiser les filtres
              </CTAButton>
              <Link href="/studio">
                <CTAButton variant="primary">
                  Ouvrir le Configurateur
                </CTAButton>
              </Link>
            </div>
          </motion.div>
        ) : (
          <AnimatePresence mode="popLayout">
            <GridSystem cols={3} gap="lg">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </GridSystem>
          </AnimatePresence>
        )}
      </SectionContainer>

      {/* CTA */}
      <SectionContainer dark>
        <div className="flex flex-col items-center gap-[var(--space-3)] text-center">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            Vous ne trouvez pas votre format ?
          </h2>
          <p className="max-w-lg text-ceramic/70">
            Notre équipe d&apos;ingénieurs conçoit des packaging sur-mesure
            adaptés à vos dimensions et spécifications exactes.
          </p>
          <Link href="/contact">
            <CTAButton variant="secondary" size="lg">
              Demander un devis sur-mesure
            </CTAButton>
          </Link>
        </div>
      </SectionContainer>
    </div>
  );
}

export function CatalogueClient() {
  return (
    <>
      <Navbar />
      <Suspense>
        <CatalogueContent />
      </Suspense>
      <Footer />
    </>
  );
}
