"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Fil d'Ariane" className="mb-[var(--space-4)]">
      <ol className="flex flex-wrap items-center gap-1 text-[14px] text-slate">
        <li>
          <Link href="/" className="transition-colors duration-[var(--duration-fast)] hover:text-anthracite">
            Accueil
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-1">
            <ChevronRight size={14} className="text-slate/50" />
            {item.href ? (
              <Link href={item.href} className="transition-colors duration-[var(--duration-fast)] hover:text-anthracite">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-anthracite">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
