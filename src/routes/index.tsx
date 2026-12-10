import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone, MapPin, ArrowRight, Calendar, Truck, Boxes, Building2, HardHat, Wrench, Hammer,
  Droplets, PaintRoller, Bolt, Factory, Zap, Grid3x3, Menu, X, MessageCircle, Send, Check,
} from "lucide-react";
import hero from "@/assets/hero.jpg";
import tools from "@/assets/tools.jpg";
import { PRODUCTS, DOMAINS, PHONE, PHONE_HREF, ADDRESS } from "@/lib/cgeda-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CGEDA — Matériaux, quincaillerie et outillage à Agadir" },
      { name: "description", content: "C.G.E.D.A., fournisseur professionnel en matériaux de construction, quincaillerie et outillage à Agadir depuis 2000. Demandez un devis." },
      { property: "og:title", content: "CGEDA — Votre fournisseur à Agadir" },
      { property: "og:description", content: "Matériaux, quincaillerie et outillage pour les professionnels du bâtiment à Agadir, depuis 2000." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ICONS = [Building2, Hammer, Wrench, Droplets, PaintRoller, Bolt, Factory, Zap, Grid3x3];
const DOMAIN_ICONS = [HardHat, Hammer, Droplets, Zap, Factory, PaintRoller];

function Btn({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "ghost" | "dark" }) {
  const cls = {
    primary: "bg-primary text-primary-foreground hover:brightness-95",
    dark: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
    ghost: "border border-secondary-foreground/40 text-secondary-foreground hover:bg-secondary-foreground/10",
  }[variant];
  return (
    <a href={href} className={`group inline-flex items-center gap-2 rounded-sm px-6 py-3.5 text-sm font-semibold uppercase tracking-wide transition-all hover:-translate-y-0.5 ${cls}`}>
      {children}
    </a>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary"><span className="h-0.5 w-8 bg-primary" />{children}</p>;
}

function Index() {
  const [open, setOpen] = useState(false);
  const nav = [["Accueil", "#accueil"], ["Produits", "#produits"], ["Domaines", "#domaines"], ["À propos", "#apropos"], ["Contact", "#contact"]];
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-secondary-foreground/10 bg-secondary/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
          <a href="#accueil" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-sm bg-primary font-display text-sm text-primary-foreground">CG</span>
            <span className="font-display text-lg tracking-wide text-secondary-foreground">CGEDA</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map(([l, h]) => <a key={h} href={h} className="text-sm font-medium text-secondary-foreground/80 transition-colors hover:text-primary">{l}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <a href={PHONE_HREF} aria-label="Appeler" className="grid h-10 w-10 place-items-center rounded-sm text-secondary-foreground md:hidden"><Phone className="h-5 w-5" /></a>
            <a href="#devis" className="hidden rounded-sm bg-primary px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-primary-foreground md:inline-block">Demander un devis</a>
            <button onClick={() => setOpen(!open)} aria-label="Menu" className="grid h-10 w-10 place-items-center text-secondary-foreground md:hidden">{open ? <X /> : <Menu />}</button>
          </div>
        </div>
        {open && (
          <div className="border-t border-secondary-foreground/10 px-5 py-4 md:hidden">
            {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block py-2.5 text-secondary-foreground">{l}</a>)}
            <a href="#devis" onClick={() => setOpen(false)} className="mt-3 block rounded-sm bg-primary py-3 text-center text-sm font-bold uppercase text-primary-foreground">Demander un devis</a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="accueil" className="relative flex min-h-[92vh] items-end overflow-hidden bg-secondary pt-16">
        <img src={hero} alt="Entrepôt de matériaux de construction et outillage" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/70 to-secondary/20" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-24">
          <Label>Distribution professionnelle · Agadir</Label>
          <h1 className="max-w-4xl font-display text-4xl leading-[1.05] text-secondary-foreground sm:text-5xl lg:text-7xl">
            Votre fournisseur en matériaux, quincaillerie et outillage <span className="text-primary">à Agadir</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-secondary-foreground/80">
            Une offre professionnelle pour les besoins du bâtiment, de la construction et de l'équipement.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Btn href="#devis">Demander un devis <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Btn>
            <Btn href="#contact" variant="ghost">Nous contacter</Btn>
          </div>
        </div>
      </section>

      {/* Réassurance */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
          {[[Calendar, "Depuis 2000", "Plus de 25 ans d'activité"], [MapPin, "Agadir", "Implantation locale"], [Truck, "Distribution professionnelle", "Orientée professionnels"], [Boxes, "Large gamme", "Multi-produits"]].map(([I, t, s], i) => {
            const Icon = I as typeof Calendar;
            return (
              <div key={i} className="flex items-center gap-4 border-border p-6 lg:border-r lg:last:border-r-0 [&:nth-child(odd)]:border-r">
                <Icon className="h-8 w-8 shrink-0 text-primary" />
                <div><p className="font-bold leading-tight">{t as string}</p><p className="text-sm text-muted-foreground">{s as string}</p></div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Produits */}
      <section id="produits" className="mx-auto max-w-7xl px-5 py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div><Label>Nos produits</Label><h2 className="max-w-xl font-display text-3xl sm:text-5xl">Neuf familles de produits pour vos chantiers</h2></div>
          <p className="max-w-sm text-muted-foreground">Une offre multi-spécialiste pour centraliser vos approvisionnements auprès d'un seul fournisseur.</p>
        </div>
        <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p, i) => {
            const Icon = ICONS[i % ICONS.length]!;
            return (
              <a key={p.title} href="#devis" className="group relative bg-card p-8 transition-colors hover:bg-secondary">
                <span className="absolute right-6 top-6 font-display text-sm text-muted-foreground/50 group-hover:text-primary">{String(i + 1).padStart(2, "0")}</span>
                <Icon className="h-10 w-10 text-primary transition-transform group-hover:scale-110" strokeWidth={1.5} />
                <h3 className="mt-6 text-xl font-bold group-hover:text-secondary-foreground">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground group-hover:text-secondary-foreground/70">{p.desc}</p>
                <span className="mt-6 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-primary opacity-0 transition-opacity group-hover:opacity-100">Demander un devis <ArrowRight className="h-3 w-3" /></span>
              </a>
            );
          })}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-sm bg-accent p-6">
          <p className="font-semibold">Vous ne trouvez pas la famille de produits recherchée ? Consultez-nous.</p>
          <Btn href="#devis" variant="dark">Demander un devis</Btn>
        </div>
      </section>

      {/* Pourquoi */}
      <section className="bg-secondary py-24 text-secondary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
          <img src={tools} alt="Outillage, boulonnerie et raccords de plomberie" loading="lazy" width={1280} height={960} className="aspect-[4/3] w-full rounded-sm object-cover" />
          <div>
            <Label>Pourquoi CGEDA ?</Label>
            <h2 className="font-display text-3xl sm:text-5xl">Un fournisseur pensé pour les professionnels</h2>
            <ul className="mt-10 space-y-6">
              {[["Offre multi-produits", "Matériaux, quincaillerie, outillage, sanitaire, électricité et plus, réunis chez un même fournisseur."], ["Orientation professionnelle", "Une activité de distribution tournée vers les besoins des professionnels du bâtiment et de l'équipement."], ["Implantation à Agadir", "Un interlocuteur local, au service d'Agadir et de sa région."], ["Entreprise créée en 2000", "Une présence établie dans la distribution depuis plus de deux décennies."]].map(([t, d]) => (
                <li key={t} className="flex gap-4">
                  <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-sm bg-primary text-primary-foreground"><Check className="h-4 w-4" /></span>
                  <div><p className="text-lg font-bold">{t}</p><p className="text-secondary-foreground/70">{d}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Domaines */}
      <section id="domaines" className="mx-auto max-w-7xl px-5 py-24">
        <Label>Domaines</Label>
        <h2 className="mb-12 max-w-2xl font-display text-3xl sm:text-5xl">Au service des métiers du bâtiment</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DOMAINS.map((d, i) => {
            const Icon = DOMAIN_ICONS[i % DOMAIN_ICONS.length]!;
            return (
              <div key={d.title} className="group flex gap-5 rounded-sm border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg">
                <Icon className="h-8 w-8 shrink-0 text-primary" strokeWidth={1.5} />
                <div><h3 className="font-bold">{d.title}</h3><p className="mt-1 text-sm text-muted-foreground">{d.desc}</p></div>
              </div>
            );
          })}
        </div>
      </section>

      {/* À propos */}
      <section id="apropos" className="border-y border-border bg-muted py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_2fr]">
          <div><Label>À propos</Label><p className="font-display text-7xl text-primary">2000</p><p className="mt-2 font-semibold">Année de création</p></div>
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">C.G.E.D.A. — Compagnie Générale d'Équipement et de Distribution d'Agadir</h2>
            <p className="mt-6 text-lg text-muted-foreground">Créée en 2000 et basée à Agadir, CGEDA est une entreprise marocaine spécialisée dans la distribution de matériaux de construction, de quincaillerie et d'outillage. Elle accompagne les professionnels du bâtiment, de la construction et de l'équipement avec une offre multi-produits couvrant les principaux besoins des chantiers.</p>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section id="devis" className="bg-primary py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 lg:flex-row lg:items-center">
          <h2 className="max-w-3xl font-display text-3xl text-primary-foreground sm:text-4xl">Vous recherchez un produit ou une fourniture pour votre chantier ?</h2>
          <div className="flex flex-wrap gap-3">
            <Btn href={PHONE_HREF} variant="dark"><Phone className="h-4 w-4" /> Demander un devis</Btn>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-5 py-24">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Label>Contact</Label>
            <h2 className="font-display text-3xl sm:text-5xl">Parlons de votre besoin</h2>
            <div className="mt-10 space-y-6">
              <div className="flex gap-4"><MapPin className="h-6 w-6 shrink-0 text-primary" /><div><p className="text-sm text-muted-foreground">Adresse</p><p className="text-lg font-semibold">{ADDRESS}</p></div></div>
              <div className="flex gap-4"><Phone className="h-6 w-6 shrink-0 text-primary" /><div><p className="text-sm text-muted-foreground">Téléphone</p><a href={PHONE_HREF} className="text-lg font-semibold hover:text-primary">{PHONE}</a></div></div>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Btn href={PHONE_HREF}><Phone className="h-4 w-4" /> Appeler maintenant</Btn>
              <Btn href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`} variant="dark">Itinéraire</Btn>
            </div>
          </div>
          <iframe title="Carte CGEDA Agadir" loading="lazy" className="min-h-[360px] w-full rounded-sm border border-border" src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`} />
        </div>
      </section>

      <footer className="bg-secondary py-10 text-secondary-foreground/60">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-5 text-sm">
          <p>© {new Date().getFullYear()} C.G.E.D.A. — Agadir</p>
          <p>{ADDRESS} · {PHONE}</p>
        </div>
      </footer>

      <Chatbot />
    </div>
  );
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"home" | "products">("home");
  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-[320px] overflow-hidden rounded-sm border border-border bg-card shadow-2xl animate-in fade-in slide-in-from-bottom-2">
          <div className="flex items-center justify-between bg-secondary px-4 py-3 text-secondary-foreground">
            <p className="font-bold">Assistant CGEDA</p>
            <button onClick={() => setOpen(false)} aria-label="Fermer"><X className="h-4 w-4" /></button>
          </div>
          <div className="max-h-[380px] space-y-3 overflow-y-auto p-4 text-sm">
            <p className="rounded-sm bg-muted p-3">Bonjour ! Besoin d'un produit ? Je peux vous orienter vers nos familles de produits ou une demande de devis.</p>
            {step === "home" ? (
              <div className="space-y-2">
                <button onClick={() => setStep("products")} className="w-full rounded-sm border border-border p-2.5 text-left hover:border-primary">Voir les familles de produits</button>
                <a href="#devis" onClick={() => setOpen(false)} className="block rounded-sm border border-border p-2.5 hover:border-primary">Demander un devis</a>
                <a href={PHONE_HREF} className="block rounded-sm border border-border p-2.5 hover:border-primary">Appeler le {PHONE}</a>
              </div>
            ) : (
              <>
                <p className="rounded-sm bg-muted p-3">Voici nos familles de produits. Pour la disponibilité et les tarifs, contactez directement notre équipe.</p>
                <div className="flex flex-wrap gap-1.5">
                  {PRODUCTS.map((p) => <a key={p.title} href="#produits" onClick={() => setOpen(false)} className="rounded-sm bg-accent px-2 py-1 text-xs hover:bg-primary">{p.title}</a>)}
                </div>
                <a href="#devis" onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 rounded-sm bg-primary p-2.5 font-semibold text-primary-foreground"><Send className="h-4 w-4" /> Demander un devis</a>
                <button onClick={() => setStep("home")} className="text-xs text-muted-foreground underline">Retour</button>
              </>
            )}
          </div>
        </div>
      )}
      <button onClick={() => setOpen(!open)} className="ml-auto flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-xl transition-transform hover:scale-105">
        <MessageCircle className="h-5 w-5" /> {!open && <span className="hidden sm:inline">Besoin d'un produit ?</span>}
      </button>
    </div>
  );
}
