import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  ArrowUpRight,
  Brush,
  Clock3,
  Gem,
  HeartHandshake,
  MapPin,
  MoveRight,
  PhoneCall,
  Quote,
  Scissors,
  ShieldCheck,
  Sparkles,
  Stars,
  WandSparkles
} from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/reveal";

/* ─────────────────── DATA ─────────────────── */

const navigation = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Bridal", href: "#bridal" },
  { label: "Contact", href: "#contact" }
];

const serviceIcons: Record<string, LucideIcon> = {
  cuts: Scissors,
  colour: WandSparkles,
  highlights: Stars,
  smoothing: ShieldCheck,
  extensions: Gem,
  bridal: Sparkles,
  lashes: Brush,
  skin: HeartHandshake
};

const services = [
  {
    key: "colour",
    title: "Hair Colour & Balayage",
    description:
      "Dimensional colour work and luminous balayage designed to feel bespoke, flattering, and effortlessly elevated.",
    image: "/images/balayage.png",
    featured: true
  },
  {
    key: "bridal",
    title: "Makeup & Bridal Beauty",
    description:
      "Soft glam, occasion makeup, and elevated bridal styling crafted for beautiful longevity and unforgettable photos.",
    image: "/images/bridal-hero.png",
    featured: true
  },
  {
    key: "extensions",
    title: "Hair Extensions",
    description:
      "Length and fullness blended with care for seamless movement, natural integration, and camera-ready glamour.",
    image: "/images/extensions.png",
    featured: true
  },
  {
    key: "cuts",
    title: "Haircuts & Styling",
    description:
      "Precision cuts, silk-smooth blowouts, and polished styling tailored to your features, routine, and personal aesthetic."
  },
  {
    key: "highlights",
    title: "Highlights",
    description:
      "Brightening placement and glossy tonal refinement that add movement, softness, and a more expensive-looking finish."
  },
  {
    key: "smoothing",
    title: "Keratin & Smoothing",
    description:
      "Frizz-softening, shine-enhancing treatments for sleek texture, easier styling, and beautifully managed hair health."
  },
  {
    key: "lashes",
    title: "Lashes & Brows",
    description:
      "Clean shaping, refined definition, and finishing touches that make the entire beauty look feel intentional."
  },
  {
    key: "skin",
    title: "Waxing & Facials",
    description:
      "Skin-prepping essentials and self-care treatments that leave you polished, refreshed, and event ready."
  }
];

const pillars = [
  {
    title: "Tailored consultation",
    description:
      "Every appointment begins with listening. Desired tone, lifestyle, maintenance, and finish all shape the service plan."
  },
  {
    title: "Detail-led artistry",
    description:
      "From colour placement to final styling, each step is refined to deliver polished results that look considered from every angle."
  },
  {
    title: "Luxury that feels personal",
    description:
      "Warm hospitality, calm energy, and attentive care create a salon visit that feels indulgent without ever feeling intimidating."
  }
];

const process = [
  {
    step: "01",
    title: "Consult and curate",
    description:
      "We shape the appointment around your goals, timeline, hair condition, and the feeling you want to leave with."
  },
  {
    step: "02",
    title: "Craft the transformation",
    description:
      "Colour, cut, treatment, or beauty service is executed with a balance of artistry, restraint, and technical care."
  },
  {
    step: "03",
    title: "Finish with polish",
    description:
      "The final look is styled for the mirror moment, the camera, and the confidence that follows you out the door."
  }
];

const gallery = [
  {
    title: "Balayage dimension",
    label: "Signature colour",
    image: "/images/gallery-balayage.png",
    aspect: "portrait" as const
  },
  {
    title: "Gloss and brightening",
    label: "Highlights",
    image: "/images/gallery-highlights.png",
    aspect: "square" as const
  },
  {
    title: "Event-ready glam",
    label: "Bridal beauty",
    image: "/images/gallery-bridal.png",
    aspect: "portrait" as const
  },
  {
    title: "Silk press and smoothing",
    label: "Treatment focus",
    image: "/images/gallery-treatment.png",
    aspect: "landscape" as const
  },
  {
    title: "Polished finishing touches",
    label: "Lashes & brows",
    image: "/images/gallery-lashes.png",
    aspect: "square" as const
  }
];

const testimonials = [
  {
    quote:
      "I felt listened to from the start. My colour looked refined, expensive, and exactly right for my skin tone.",
    author: "Colour client, Streetsville"
  },
  {
    quote:
      "The experience felt calm and elevated, and the finishing details made me feel event-ready before I even left the chair.",
    author: "Beauty client, Mississauga"
  },
  {
    quote:
      "From consultation to final style, everything felt thoughtful. The result was polished, soft, and incredibly confidence-boosting.",
    author: "Bridal client, Peel Region"
  }
];

const bridalHighlights = [
  "Bridal hair styling with elegant staying power",
  "Soft glam makeup designed for photos and in-person glow",
  "Trial appointments for clarity, confidence, and calm",
  "A refined beauty experience for weddings and milestone events"
];

/* ─────────────────── PAGE ─────────────────── */

export default function Home() {
  const featuredServices = services.filter((s) => s.featured);
  const supportingServices = services.filter((s) => !s.featured);

  return (
    <main className="relative overflow-hidden" id="main-content">
      {/* Ambient Background Glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[40rem] bg-[radial-gradient(ellipse_at_30%_-10%,rgba(234,217,195,0.12),transparent_50%)]" />
      <div className="pointer-events-none absolute left-[-12rem] top-[20rem] h-80 w-80 rounded-full bg-rose/15 blur-[140px]" />
      <div className="pointer-events-none absolute right-[-10rem] top-[8rem] h-60 w-60 rounded-full bg-gold/8 blur-[120px]" />

      {/* ═══════════════ NAVIGATION ═══════════════ */}
      <header className="section-shell sticky top-3 z-50 pt-3">
        <div className="glass-panel flex items-center justify-between rounded-full px-4 py-2.5 md:px-6">
          <a className="flex items-center gap-2.5" href="#home">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/8 font-display text-lg text-ivory">
              U
            </span>
            <div>
              <p className="text-[0.58rem] uppercase tracking-[0.35em] text-champagne/70">
                Unica
              </p>
              <p className="text-[0.82rem] font-medium text-ivory">
                Hair & Beauty Salon
              </p>
            </div>
          </a>

          <nav aria-label="Primary" className="hidden gap-7 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                className="text-[0.82rem] text-mist transition hover:text-ivory"
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a className="button-secondary hidden sm:inline-flex" href="#services">
              View services
            </a>
            <a className="button-primary" href="tel:+19058261656">
              Call now
            </a>
          </div>
        </div>
      </header>

      {/* ═══════════════ HERO SECTION ═══════════════ */}
      <section className="section-shell relative pt-8 md:pt-12" id="home">
        {/* Hero Content — Cinematic Editorial Layout */}
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-5">
          {/* Left: Headline + CTA */}
          <Reveal className="flex flex-col justify-center lg:col-span-6 lg:pr-4">
            <p className="eyebrow">Luxury Hair & Beauty in Streetsville</p>
            <h1 className="mt-5 max-w-[540px] font-display text-[2.8rem] leading-[0.92] text-ivory sm:text-[3.6rem] lg:text-[4.4rem]">
              Refined colour, polished glam, and beauty artistry that makes
              confidence feel visible.
            </h1>
            <p className="mt-5 max-w-md text-[0.95rem] leading-7 text-mist">
              Unica Hair & Beauty Salon is designed for women who want more than
              a service menu — seeking luminous hair, tailored care, and results
              that feel unmistakably elevated.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a className="button-primary" href="#contact">
                Book your consultation
                <ArrowRight className="h-4 w-4" />
              </a>
              <a className="button-secondary" href="#gallery">
                Explore the lookbook
              </a>
            </div>

            {/* Compact Info Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-white/8 pt-6">
              <div>
                <p className="text-[0.6rem] uppercase tracking-[0.3em] text-champagne/60">
                  Location
                </p>
                <p className="mt-1 text-sm text-mist">Streetsville, Mississauga</p>
              </div>
              <div className="h-8 w-px bg-white/8" />
              <div>
                <p className="text-[0.6rem] uppercase tracking-[0.3em] text-champagne/60">
                  Specialty
                </p>
                <p className="mt-1 text-sm text-mist">Colour, Bridal & Beauty</p>
              </div>
              <div className="h-8 w-px bg-white/8 hidden sm:block" />
              <a
                className="hidden sm:flex items-center gap-1.5 text-sm text-champagne transition hover:text-ivory"
                href="tel:+19058261656"
              >
                (905) 826-1656
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>

          {/* Right: Editorial Image Composition */}
          <Reveal className="relative lg:col-span-6" delay={0.08}>
            <div className="relative">
              {/* Main Hero Image — tall portrait crop */}
              <div className="img-frame img-frame--editorial overflow-hidden">
                <Image
                  src="/images/hero-salon.png"
                  alt="Luxury salon interior with warm lighting and elegant styling stations"
                  width={800}
                  height={1120}
                  className="object-cover"
                  priority
                />
                {/* Overlay gradient for text legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              </div>

              {/* Floating accent card — offset over image */}
              <div className="float-accent bottom-5 left-5 right-5 p-4 md:bottom-6 md:left-6 md:right-auto md:max-w-[260px]">
                <p className="text-[0.58rem] uppercase tracking-[0.32em] text-champagne/70">
                  Boutique destination
                </p>
                <p className="mt-2 font-display text-xl leading-tight text-ivory">
                  Premium colour, tailored beauty, and calm, personal care.
                </p>
                <p className="mt-2 text-xs leading-5 text-mist/80">
                  128 Queen St S, Unit #5, Mississauga
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Trust Strip — compact row below hero */}
        <Reveal className="mt-6" delay={0.15}>
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/6 bg-white/[0.02] px-5 py-4">
            <span className="text-[0.6rem] uppercase tracking-[0.3em] text-champagne/60 mr-2">
              Trusted for
            </span>
            {["Luxury colour artistry", "Personalized consultations", "Bridal & event beauty"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/8 bg-white/[0.03] px-3.5 py-1.5 text-xs text-mist"
              >
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ═══════════════ ABOUT / BRAND STORY ═══════════════ */}
      <section className="section-shell py-16 md:py-20" id="about">
        <div className="section-divider mb-14" />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Tall editorial image */}
          <Reveal className="lg:col-span-5 lg:row-span-2">
            <div className="img-frame img-frame--portrait img-overlay">
              <Image
                src="/images/brand-portrait.png"
                alt="Woman with beautifully styled hair at luxury salon mirror"
                width={640}
                height={854}
              />
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                <p className="eyebrow mb-3">Brand Story</p>
                <h2 className="max-w-sm font-display text-[2rem] leading-[0.95] text-ivory sm:text-[2.6rem]">
                  A luxury beauty destination shaped around artistry and trust.
                </h2>
              </div>
            </div>
          </Reveal>

          {/* Right: Stacked editorial content */}
          <div className="space-y-5 lg:col-span-7">
            <Reveal delay={0.06}>
              <div className="section-card p-6 md:p-8">
                <p className="max-w-xl font-display text-[1.65rem] leading-[1.15] text-ivory md:text-[2rem]">
                  More than a salon visit — Unica is a tailored beauty ritual for
                  colour refreshes, confidence boosts, and the women who want to
                  leave looking more polished than when they arrived.
                </p>
                <p className="mt-4 max-w-lg text-sm leading-7 text-mist">
                  From soft balayage and dimensional highlights to smoothing
                  treatments, bridal glam, lashes, brows, waxing, and skin
                  preparation — the brand experience is centred on beautiful
                  transformation without sacrificing elegance or comfort.
                </p>
              </div>
            </Reveal>

            {/* About Points — 2x2 offset grid */}
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { title: "Personalized care", copy: "Consultations built around tone, maintenance, occasion, and the finish that will feel most like you." },
                { title: "Beauty transformation", copy: "Services designed to create visible refinement, softness, shine, and a sense of confidence." },
                { title: "Luxury details", copy: "A layered, calming environment where every touchpoint feels elevated and intentionally considered." },
                { title: "Local destination", copy: "Located in Streetsville, Unica is well placed for Mississauga clients seeking a boutique beauty experience." }
              ].map((item, i) => (
                <Reveal key={item.title} className={i % 2 === 1 ? "sm:translate-y-3" : ""} delay={0.1 + i * 0.04}>
                  <div className="editorial-card p-4 h-full">
                    <p className="text-[0.6rem] uppercase tracking-[0.3em] text-champagne/70">
                      {item.title}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-mist">{item.copy}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Consultation Image — landscape */}
            <Reveal delay={0.2}>
              <div className="img-frame img-frame--wide img-overlay">
                <Image
                  src="/images/consultation.png"
                  alt="Stylist consultation with client in premium salon interior"
                  width={800}
                  height={450}
                />
                <div className="absolute bottom-0 left-0 p-5 z-10">
                  <p className="text-[0.58rem] uppercase tracking-[0.3em] text-champagne/70">
                    The Experience
                  </p>
                  <p className="mt-1 max-w-xs text-sm text-ivory/90">
                    Every appointment begins with a conversation — not a checklist.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════ SERVICES ═══════════════ */}
      <section className="section-shell py-12 md:py-16" id="services">
        <div className="section-divider mb-12" />

        {/* Section Header — centered editorial */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center mb-10">
            <p className="eyebrow mx-auto">Signature Services</p>
            <h2 className="mt-5 font-display text-[2.4rem] leading-[0.92] text-ivory sm:text-[3.2rem]">
              Curated services for polished, camera-ready, confidence-lifting
              results.
            </h2>
            <p className="mt-4 text-sm leading-7 text-mist">
              Each service is consultation-led, detail-obsessed, and designed to
              deliver a result that looks considered from every angle.
            </p>
          </div>
        </Reveal>

        {/* Featured Services — Large editorial cards with images */}
        <div className="grid gap-5 md:grid-cols-12">
          {/* Main Featured: Colour & Balayage — large card */}
          <Reveal className="md:col-span-7" delay={0.05}>
            <div className="img-frame group relative overflow-hidden rounded-[1.6rem]" style={{ aspectRatio: "7/5" }}>
              <Image
                src="/images/balayage.png"
                alt="Beautiful balayage hair colour result"
                width={800}
                height={570}
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                <div className="flex items-center gap-3 mb-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-champagne">
                    <WandSparkles className="h-4 w-4" />
                  </span>
                  <span className="text-[0.58rem] uppercase tracking-[0.3em] text-champagne/80">
                    Featured Service
                  </span>
                </div>
                <h3 className="max-w-sm font-display text-[1.8rem] leading-[0.95] text-ivory md:text-[2.4rem]">
                  Hair Colour & Balayage
                </h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-mist/90">
                  Dimensional colour work and luminous balayage designed to feel
                  bespoke, flattering, and effortlessly elevated.
                </p>
                <a className="mt-4 inline-flex items-center gap-2 text-sm text-champagne/90 transition hover:text-ivory" href="#contact">
                  Book this service <MoveRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Two stacked featured cards */}
          <div className="md:col-span-5 grid gap-5">
            <Reveal delay={0.1}>
              <div className="img-frame group relative overflow-hidden rounded-[1.6rem]" style={{ aspectRatio: "5/4" }}>
                <Image
                  src="/images/bridal-hero.png"
                  alt="Elegant bridal beauty portrait"
                  width={600}
                  height={480}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-3.5 w-3.5 text-champagne/80" />
                    <span className="text-[0.55rem] uppercase tracking-[0.28em] text-champagne/70">Featured</span>
                  </div>
                  <h3 className="font-display text-[1.5rem] leading-[0.95] text-ivory">
                    Makeup & Bridal Beauty
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-mist/85">
                    Soft glam, occasion makeup, and elevated bridal styling.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="img-frame group relative overflow-hidden rounded-[1.6rem]" style={{ aspectRatio: "5/3" }}>
                <Image
                  src="/images/extensions.png"
                  alt="Luxurious hair extensions with seamless blend"
                  width={600}
                  height={360}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Gem className="h-3.5 w-3.5 text-champagne/80" />
                    <span className="text-[0.55rem] uppercase tracking-[0.28em] text-champagne/70">Featured</span>
                  </div>
                  <h3 className="font-display text-[1.5rem] leading-[0.95] text-ivory">
                    Hair Extensions
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-mist/85">
                    Length and fullness blended with care for seamless glamour.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Supporting Services — Compact modular grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {supportingServices.map((service, i) => {
            const Icon = serviceIcons[service.key];
            return (
              <Reveal key={service.key} delay={0.05 * i}>
                <div className="service-card group h-full rounded-[1.4rem] p-4">
                  <div className="relative flex h-full flex-col justify-between">
                    <div>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/8 text-champagne">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="mt-3 font-display text-[1.25rem] leading-[0.95] text-ivory transition duration-300 group-hover:text-champagne">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-xs leading-5 text-mist">
                        {service.description}
                      </p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-champagne/75">
                      Explore
                      <MoveRight className="h-3.5 w-3.5 transition duration-300 group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}

          {/* CTA card in the grid */}
          <Reveal delay={0.25}>
            <div className="accent-card flex h-full flex-col justify-between rounded-[1.4rem] p-4">
              <div>
                <p className="text-[0.58rem] uppercase tracking-[0.3em] text-champagne/70">
                  All services
                </p>
                <p className="mt-3 font-display text-[1.25rem] leading-tight text-ivory">
                  Consultation-led. Detail-obsessed. Designed around you.
                </p>
              </div>
              <a className="button-primary mt-4 text-xs" href="#contact">
                Book a service
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════ WHY UNICA + PROCESS ═══════════════ */}
      <section className="section-shell py-12 md:py-16">
        <div className="section-divider mb-12" />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left: Large consultation/experience image */}
          <Reveal className="lg:col-span-5">
            <div className="img-frame img-frame--portrait img-overlay sticky top-24">
              <Image
                src="/images/consultation.png"
                alt="Premium salon consultation experience"
                width={640}
                height={854}
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                <p className="eyebrow mb-2">Why Unica</p>
                <h2 className="max-w-sm font-display text-[2rem] leading-[0.95] text-ivory sm:text-[2.4rem]">
                  The experience is designed to feel luxurious before the first
                  service even begins.
                </h2>
              </div>
            </div>
          </Reveal>

          {/* Right: Pillars + Process as editorial vertical timeline */}
          <div className="space-y-5 lg:col-span-7">
            <Reveal delay={0.05}>
              <div className="section-card p-6 md:p-8">
                <p className="text-sm leading-7 text-mist">
                  Premium beauty outcomes paired with the emotional reassurance
                  clients actually remember: being heard, cared for, guided
                  honestly, and finished with meticulous polish.
                </p>
              </div>
            </Reveal>

            {/* Pillars — Staggered editorial cards */}
            {pillars.map((pillar, i) => (
              <Reveal
                key={pillar.title}
                className={i === 1 ? "lg:ml-8" : i === 2 ? "lg:ml-4" : ""}
                delay={0.1 + i * 0.06}
              >
                <div className="editorial-card p-5">
                  <div className="deco-line mb-4" />
                  <h3 className="font-display text-[1.4rem] leading-tight text-ivory">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-mist">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}

            {/* Process — Vertical editorial timeline */}
            <Reveal delay={0.3}>
              <div className="section-card p-6 md:p-8 mt-2">
                <p className="eyebrow mb-6">Our Process</p>
                <div className="space-y-6">
                  {process.map((item, index) => (
                    <div key={item.step} className="process-step">
                      <div className="flex items-baseline gap-3">
                        <span className="stat-block text-[2.5rem]">{item.step}</span>
                        <h3 className="font-display text-xl text-ivory">{item.title}</h3>
                      </div>
                      <p className="mt-1 text-sm leading-6 text-mist">
                        {item.description}
                      </p>
                      {index < process.length - 1 && (
                        <div className="mt-5 h-px bg-white/6" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.36}>
              <a className="button-secondary inline-flex" href="#contact">
                Plan your appointment
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════ GALLERY / LOOKBOOK ═══════════════ */}
      <section className="section-shell py-12 md:py-16" id="gallery">
        <div className="section-divider mb-12" />

        <Reveal>
          <div className="mb-10 max-w-xl">
            <p className="eyebrow">Transformation Lookbook</p>
            <h2 className="mt-5 font-display text-[2.4rem] leading-[0.92] text-ivory sm:text-[3rem]">
              An art-directed gallery that feels more like a beauty campaign.
            </h2>
          </div>
        </Reveal>

        {/* Masonry-inspired editorial gallery */}
        <div className="grid gap-4 md:grid-cols-12 md:auto-rows-[140px]">
          {/* Large portrait — Balayage */}
          <Reveal className="md:col-span-5 md:row-span-4" delay={0.05}>
            <div className="img-frame img-overlay group h-full overflow-hidden">
              <Image
                src={gallery[0].image}
                alt={gallery[0].title}
                width={640}
                height={900}
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                <span className="text-[0.55rem] uppercase tracking-[0.28em] text-champagne/70">
                  {gallery[0].label}
                </span>
                <h3 className="mt-1 font-display text-xl text-ivory">
                  {gallery[0].title}
                </h3>
              </div>
            </div>
          </Reveal>

          {/* Square — Highlights */}
          <Reveal className="md:col-span-4 md:row-span-2" delay={0.1}>
            <div className="img-frame img-overlay group h-full overflow-hidden">
              <Image
                src={gallery[1].image}
                alt={gallery[1].title}
                width={500}
                height={500}
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 p-4 z-10">
                <span className="text-[0.55rem] uppercase tracking-[0.28em] text-champagne/70">
                  {gallery[1].label}
                </span>
                <h3 className="mt-1 font-display text-lg text-ivory">
                  {gallery[1].title}
                </h3>
              </div>
            </div>
          </Reveal>

          {/* Small portrait — Bridal */}
          <Reveal className="md:col-span-3 md:row-span-3" delay={0.14}>
            <div className="img-frame img-overlay group h-full overflow-hidden">
              <Image
                src={gallery[2].image}
                alt={gallery[2].title}
                width={400}
                height={560}
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 p-4 z-10">
                <span className="text-[0.55rem] uppercase tracking-[0.28em] text-champagne/70">
                  {gallery[2].label}
                </span>
                <h3 className="mt-1 font-display text-lg text-ivory">
                  {gallery[2].title}
                </h3>
              </div>
            </div>
          </Reveal>

          {/* Wide landscape — Treatment */}
          <Reveal className="md:col-span-4 md:row-span-2" delay={0.18}>
            <div className="img-frame img-overlay group h-full overflow-hidden">
              <Image
                src={gallery[3].image}
                alt={gallery[3].title}
                width={600}
                height={400}
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 p-4 z-10">
                <span className="text-[0.55rem] uppercase tracking-[0.28em] text-champagne/70">
                  {gallery[3].label}
                </span>
                <h3 className="mt-1 font-display text-lg text-ivory">
                  {gallery[3].title}
                </h3>
              </div>
            </div>
          </Reveal>

          {/* Square — Lashes */}
          <Reveal className="md:col-span-3 md:row-span-2" delay={0.22}>
            <div className="img-frame img-overlay group h-full overflow-hidden">
              <Image
                src={gallery[4].image}
                alt={gallery[4].title}
                width={400}
                height={400}
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 p-4 z-10">
                <span className="text-[0.55rem] uppercase tracking-[0.28em] text-champagne/70">
                  {gallery[4].label}
                </span>
                <h3 className="mt-1 font-display text-lg text-ivory">
                  {gallery[4].title}
                </h3>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Gallery Tag Strip */}
        <Reveal className="mt-6" delay={0.25}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[0.58rem] uppercase tracking-[0.28em] text-champagne/50 mr-1">
              Lookbook direction
            </span>
            {["Balayage reveals", "Bridal softness", "Glossy finishes", "Treatment results", "Beauty details"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5 text-[0.7rem] text-mist"
              >
                {tag}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ═══════════════ TESTIMONIALS ═══════════════ */}
      <section className="section-shell py-12 md:py-16">
        <div className="section-divider mb-12" />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Tall editorial portrait — anchors visual weight */}
          <Reveal className="lg:col-span-4 lg:row-span-2">
            <div className="img-frame img-frame--portrait img-overlay group h-full overflow-hidden">
              <Image
                src="/images/testimonial-portrait.png"
                alt="Client admiring her luminous balayage in an ornate gold-framed mirror"
                width={640}
                height={854}
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                <p className="text-[0.55rem] uppercase tracking-[0.28em] text-champagne/70">
                  Client experience
                </p>
                <p className="mt-1 text-sm text-ivory/90">
                  The mirror moment that makes it all worth it.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Featured pull-quote + supporting testimonials */}
          <div className="space-y-5 lg:col-span-8">
            {/* Featured Testimonial — dramatic pull-quote */}
            <Reveal delay={0.06}>
              <div className="section-card p-7 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <Quote className="h-5 w-5 text-champagne/50" />
                  <span className="text-[0.55rem] uppercase tracking-[0.3em] text-champagne/60">
                    Featured testimonial
                  </span>
                </div>
                <blockquote className="pull-quote">
                  <p className="font-display text-[2rem] leading-[1.08] text-ivory md:text-[2.8rem]">
                    &ldquo;{testimonials[0].quote}&rdquo;
                  </p>
                </blockquote>
                <div className="mt-6 flex items-center gap-4">
                  <div className="deco-line" />
                  <p className="text-xs uppercase tracking-[0.22em] text-mist">
                    {testimonials[0].author}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Supporting testimonials — side by side */}
            <div className="grid gap-4 sm:grid-cols-2">
              {testimonials.slice(1).map((t, i) => (
                <Reveal key={t.author} className={i === 1 ? "sm:translate-y-3" : ""} delay={0.12 + i * 0.06}>
                  <div className="testimonial-card h-full">
                    <Quote className="h-3.5 w-3.5 text-champagne/40 mb-3" />
                    <p className="text-[0.92rem] leading-7 text-ivory/90">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="mt-4 pt-3 border-t border-white/6">
                      <p className="text-xs uppercase tracking-[0.2em] text-mist">
                        {t.author}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Brand promise — accent block */}
            <Reveal delay={0.24}>
              <div className="accent-card p-5 md:p-6">
                <div className="flex items-start gap-4">
                  <Stars className="h-5 w-5 text-champagne/60 mt-1 shrink-0" />
                  <div>
                    <p className="font-display text-[1.4rem] leading-tight text-ivory">
                      Beautiful results matter more when clients also feel truly taken
                      care of.
                    </p>
                    <p className="mt-3 text-xs leading-5 text-mist/70">
                      Every appointment is designed around connection, care, and the kind of polish that builds lasting trust.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════ BRIDAL ═══════════════ */}
      <section className="section-shell py-12 md:py-16" id="bridal">
        <div className="section-divider mb-12" />

        {/* Top: Full-width cinematic bridal hero */}
        <Reveal>
          <div className="img-frame img-overlay group overflow-hidden mb-6" style={{ aspectRatio: "21/9" }}>
            <Image
              src="/images/bridal-styling.png"
              alt="Stylist carefully pinning a bride's elegant updo in a luxurious bridal suite"
              width={1200}
              height={514}
              className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7 z-10">
              <span className="inline-flex rounded-full border border-white/15 bg-ink/40 backdrop-blur-sm px-3.5 py-1.5 text-[0.58rem] uppercase tracking-[0.3em] text-champagne/90">
                Bridal beauty experience
              </span>
              <p className="mt-3 max-w-lg font-display text-[1.8rem] leading-[0.95] text-ivory md:text-[2.4rem]">
                Graceful styling, luminous makeup, and a beautifully calm start
                to the day.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Bottom: Composed grid — content + closeup + highlights */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Content block */}
          <div className="space-y-5 lg:col-span-5">
            <Reveal delay={0.06}>
              <div className="section-card p-6 md:p-8">
                <p className="eyebrow">Bridal & Special Occasion</p>
                <h2 className="mt-5 font-display text-[2rem] leading-[0.95] text-ivory sm:text-[2.6rem]">
                  Romantic, polished beauty for the moments you will remember in
                  photos forever.
                </h2>
                <p className="mt-4 text-sm leading-7 text-mist">
                  Bridal beauty at Unica is positioned around calm preparation,
                  elegant styling, soft glam, and confidence that holds from the
                  first photo to the final dance.
                </p>
              </div>
            </Reveal>

            {/* Highlight points — stacked vertically, editorial */}
            <div className="space-y-3">
              {bridalHighlights.map((item, i) => (
                <Reveal key={item} delay={0.1 + i * 0.04}>
                  <div className="editorial-card p-4 flex items-start gap-3">
                    <Sparkles className="h-3.5 w-3.5 text-champagne/50 mt-0.5 shrink-0" />
                    <p className="text-xs leading-5 text-mist">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Center: Portrait closeup — bridal beauty */}
          <Reveal className="lg:col-span-4" delay={0.08}>
            <div className="img-frame img-frame--portrait img-overlay group h-full overflow-hidden">
              <Image
                src="/images/bridal-closeup.png"
                alt="Bride with soft glam makeup, luminous skin, and a romantic loose updo with floral accessories"
                width={640}
                height={854}
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                <p className="text-[0.55rem] uppercase tracking-[0.28em] text-champagne/70">
                  Beauty close-up
                </p>
                <h3 className="mt-1 font-display text-lg text-ivory">
                  Soft glam, luminous finish
                </h3>
              </div>
            </div>
          </Reveal>

          {/* Right: Booking CTA + experience note */}
          <div className="space-y-5 lg:col-span-3">
            <Reveal delay={0.14}>
              <div className="accent-card p-5 h-full flex flex-col justify-between">
                <div>
                  <p className="text-[0.58rem] uppercase tracking-[0.3em] text-champagne/70 mb-3">
                    Bridal booking
                  </p>
                  <p className="font-display text-[1.35rem] leading-tight text-ivory">
                    Elegant beauty planning for weddings and milestone events.
                  </p>
                </div>
                <div className="mt-5 flex flex-col gap-2.5">
                  <a className="button-primary text-xs" href="#contact">
                    Enquire about bridal
                  </a>
                  <a className="button-secondary text-xs" href="tel:+19058261656">
                    Call the salon
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="editorial-card p-4">
                <div className="deco-line mb-3" />
                <p className="text-xs leading-5 text-mist">
                  Trial appointments, bridal party coordination, and on-location
                  services available upon request.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="soft-panel p-4">
                <p className="text-[0.58rem] uppercase tracking-[0.3em] text-champagne/60 mb-2">
                  Services include
                </p>
                <div className="space-y-1.5">
                  {["Bridal updo & styling", "Soft glam makeup", "Trial sessions", "Bridal party packages"].map((s) => (
                    <p key={s} className="text-xs text-mist flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-champagne/40" />
                      {s}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════ CONTACT ═══════════════ */}
      <section className="section-shell py-12 md:py-16" id="contact">
        <div className="section-divider mb-12" />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Main CTA Block */}
          <Reveal className="lg:col-span-7">
            <div className="section-card p-6 md:p-9">
              <p className="eyebrow">Book & Visit</p>
              <h2 className="mt-5 max-w-lg font-display text-[2rem] leading-[0.95] text-ivory sm:text-[2.8rem]">
                Ready for hair, beauty, and bridal care that feels as refined as
                the result?
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-mist">
                Book your appointment, ask about a consultation, or call directly
                to plan your next visit to Unica Hair & Beauty Salon in
                Streetsville.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a className="button-primary" href="tel:+19058261656">
                  <PhoneCall className="h-4 w-4" />
                  Call (905) 826-1656
                </a>
                <a className="button-secondary" href="#services">
                  Review services
                </a>
              </div>

              <div className="mt-7 border-t border-white/8 pt-5">
                <p className="font-display text-[1.4rem] leading-tight text-ivory">
                  A premium salon experience begins with a thoughtful first
                  conversation.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: Contact Details + Location Image */}
          <div className="space-y-5 lg:col-span-5">
            <Reveal delay={0.06}>
              <div className="soft-panel p-5">
                <p className="text-[0.58rem] uppercase tracking-[0.3em] text-champagne/70">
                  Appointment planning
                </p>
                <a
                  className="mt-3 block font-display text-[2rem] leading-none text-ivory transition hover:text-champagne"
                  href="tel:+19058261656"
                >
                  (905) 826-1656
                </a>
                <p className="mt-2 text-sm leading-6 text-mist">
                  Call for appointments, bridal planning, or service consultations.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="img-frame img-overlay group overflow-hidden" style={{ aspectRatio: "16/10" }}>
                <Image
                  src="/images/storefront.png"
                  alt="Luxury salon storefront at golden hour"
                  width={600}
                  height={375}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 p-4 z-10">
                  <p className="text-[0.55rem] uppercase tracking-[0.28em] text-champagne/70">
                    Salon location
                  </p>
                  <p className="mt-1 text-sm text-ivory/90">
                    Streetsville beauty destination
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              <Reveal delay={0.14}>
                <div className="editorial-card p-4 h-full">
                  <MapPin className="h-4 w-4 text-champagne/70 mb-3" />
                  <p className="text-[0.58rem] uppercase tracking-[0.3em] text-champagne/60">
                    Address
                  </p>
                  <p className="mt-2 text-sm leading-6 text-ivory">
                    128 Queen St S, Unit #5
                    <br />
                    Mississauga, ON L5M 1K8
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="editorial-card p-4 h-full">
                  <Clock3 className="h-4 w-4 text-champagne/70 mb-3" />
                  <p className="text-[0.58rem] uppercase tracking-[0.3em] text-champagne/60">
                    Experience
                  </p>
                  <p className="mt-2 text-sm leading-6 text-ivory">
                    Boutique salon feel
                    <br />
                    Personalized beauty care
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ FOOTER ═══════════════ */}
      <footer className="section-shell pb-8 pt-6">
        <div className="section-divider mb-8" />

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-display text-[2.8rem] leading-none text-ivory">
              Unica
            </p>
            <p className="mt-1 text-xs text-champagne/50">Hair & Beauty Salon</p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-mist">
              Luxury hair colour, styling, beauty services, and bridal glam for
              Streetsville and Mississauga clients seeking a refined salon
              experience.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2 lg:col-span-3 lg:justify-center lg:pt-2"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                className="text-sm text-mist transition hover:text-ivory"
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="space-y-3 lg:col-span-4 lg:text-right">
            <a className="button-primary inline-flex" href="tel:+19058261656">
              <PhoneCall className="h-4 w-4" />
              Call (905) 826-1656
            </a>
            <p className="text-xs leading-5 text-mist">
              128 Queen St S, Unit #5, Mississauga, ON L5M 1K8
            </p>
          </div>
        </div>

        <p className="mt-6 border-t border-white/6 pt-5 text-[0.7rem] text-mist/35">
          &copy; {new Date().getFullYear()} Unica Hair & Beauty Salon. All
          rights reserved.
        </p>
      </footer>
    </main>
  );
}
