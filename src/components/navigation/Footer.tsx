import Link from "next/link";
import Image from "next/image";
import { Instagram, Linkedin } from "lucide-react";

const footerLinks = {
  Solutions: [
    { href: "/catalogue", label: "Catalogue Complet" },
    { href: "/solutions", label: "Excellence Thermique" },
    { href: "/solutions/premium", label: "Custom" },
  ],
  Expertise: [
    { href: "/impact-marketing", label: "Marketing UGC" },
    { href: "/operations/logistique", label: "Logistique" },
    { href: "/operations/conformite", label: "Conformité 2030" },
  ],
  Business: [
    { href: "/calculateur", label: "Calculateur ROI" },
    { href: "/studio", label: "Capsa Studio" },
    { href: "/contact#faq", label: "FAQ" },
  ],
  Contact: [
    { href: "/contact", label: "Demander un devis" },
    { href: "/dashboard", label: "Espace Partenaire" },
    { href: "/auth/login", label: "Connexion" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-anthracite/10 bg-anthracite text-ceramic">
      <div className="mx-auto max-w-[1280px] px-[var(--space-3)] py-[var(--space-8)] md:px-[var(--space-4)]">
        <div className="grid grid-cols-1 gap-[var(--space-6)] md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Link href="/">
              <Image
                src="/images/logoCapsa.png"
                alt="Capsa — Accueil"
                width={200}
                height={56}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="mt-[var(--space-2)] text-[14px] leading-relaxed text-ceramic/60">
              Ambient Intelligence. Visible Impact.
            </p>
            <div className="mt-[var(--space-3)] flex gap-[var(--space-2)]">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-ceramic/10 transition-colors duration-[var(--duration-fast)] hover:bg-neon hover:text-anthracite"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-ceramic/10 transition-colors duration-[var(--duration-fast)] hover:bg-neon hover:text-anthracite"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-[var(--space-2)] text-[12px] font-bold uppercase tracking-[0.15em] text-ceramic/40">
                {title}
              </h3>
              <ul className="space-y-[var(--space-1)]">
                {links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-ceramic/70 transition-colors duration-[var(--duration-fast)] hover:text-neon"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-[var(--space-8)] flex flex-col items-center justify-between gap-[var(--space-2)] border-t border-ceramic/10 pt-[var(--space-4)] md:flex-row">
          <p className="text-[12px] text-ceramic/40">
            &copy; {new Date().getFullYear()} Capsa Packaging. Certifié BRC
            &amp; FSC.
          </p>
          <p className="hidden text-[12px] text-ceramic/25 md:block">
            Ambient Intelligence. Visible Impact.
          </p>
          <div className="flex gap-[var(--space-3)]">
            <Link
              href="#"
              className="text-[12px] text-ceramic/40 hover:text-ceramic/70"
            >
              Mentions légales
            </Link>
            <Link
              href="#"
              className="text-[12px] text-ceramic/40 hover:text-ceramic/70"
            >
              RGPD
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
