import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";
import { clinic, conditions, nav } from "@/data/site";
import { Btn, Reveal, SectionHeading, Sprig } from "./ui";
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import vaidya from "@/assets/vaidya.jpg";
import logo from "@/assets/logo.png";
import logoWhite from "@/assets/logo-white.png";
import logoIcon from "@/assets/logo-icon.png";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const solid = scrolled || open;
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top transparent dark gradient veil (visible at top of page) */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-black/25 to-transparent transition-opacity duration-300",
          solid ? "opacity-0" : "opacity-100",
        )}
      />

      {/* Scrolled solid navbar background with blur & soft shadow (no border line) */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-background/95 shadow-soft backdrop-blur-md transition-opacity duration-300",
          solid ? "opacity-100" : "opacity-0",
        )}
      />

      <div className="relative mx-auto flex h-24 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#top" className="flex items-center gap-3.5 group py-2">
          <div className="relative flex items-center justify-center">
            <img
              src={logoIcon}
              alt={clinic.name}
              className="h-12 w-12 rounded-full object-cover shadow-md transition-transform duration-300 group-hover:scale-105 border border-white/20"
            />
          </div>
          <div className="flex flex-col">
            <span
              className={cn(
                "font-display text-2xl font-bold leading-none tracking-wider transition-colors duration-300",
                solid ? "text-primary" : "text-ivory drop-shadow-sm",
              )}
            >
              NITYAM
            </span>
            <span
              className={cn(
                "text-[0.62rem] font-semibold uppercase tracking-[0.24em] transition-colors duration-300 mt-1",
                solid ? "text-primary/80" : "text-gold drop-shadow-sm",
              )}
            >
              AYURVEDA CLINIC
            </span>
          </div>
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={cn(
                "text-[0.78rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300 hover:text-gold",
                solid ? "text-foreground" : "text-ivory/90",
              )}
            >
              {n.label}
            </a>
          ))}
          <Btn href="#book" variant={solid ? "solid" : "light"} className="px-5 py-2.5">
            Book Consultation
          </Btn>
        </nav>
        <button
          aria-label="Menu"
          onClick={() => setOpen(!open)}
          className={cn(
            "lg:hidden transition-colors duration-300",
            solid ? "text-primary" : "text-ivory",
          )}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative overflow-hidden lg:hidden"
          >
            <div className="flex flex-col gap-5 px-6 pb-8 pt-2">
              {nav.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-3xl text-foreground"
                >
                  {n.label}
                </a>
              ))}
              <Btn href="#book" className="mt-2">
                Book Consultation
              </Btn>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden">
      <motion.img
        src={hero}
        alt="Brass bowl of herbal oil with tulsi, neem and turmeric in a sunlit Ayurvedic clinic"
        width={1920}
        height={1088}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-veil" />
      <Sprig className="absolute right-6 top-28 hidden h-64 text-ivory/40 md:block" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-40 lg:px-10 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.4 }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-gold/40 bg-black/60 px-5 py-2 text-gold backdrop-blur-md shadow-lg">
            <span className="text-xs text-gold">✦</span>
            <span className="font-sanskrit text-sm md:text-base tracking-wide text-amber-200 font-medium">
              स्वस्थस्य स्वास्थ्यरक्षणम् • आतुरस्य विकारप्रशमनम्
            </span>
            <span className="text-xs text-gold">✦</span>
          </div>
          <p className="eyebrow text-gold">Ayurvedic Panchkarma Clinic</p>
          <h1 className="mt-4 text-5xl leading-[0.98] text-ivory sm:text-6xl lg:text-8xl">
            Restore Balance.
            <br />
            <em className="font-light">Reconnect</em> With Your Health.
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-ivory/85 md:text-lg">
            Personalized Ayurvedic care and Panchkarma therapies designed around your body,
            lifestyle and individual needs.
          </p>
          <p className="mt-6 font-display text-xl italic text-gold">
            Under the guidance of {clinic.vaidya}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Btn href="#book" variant="light">
              Book a Consultation
            </Btn>
            <Btn href="#conditions" variant="ghostLight">
              Explore Treatments
            </Btn>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-28 lg:py-40">
      <Sprig className="absolute -left-6 bottom-10 h-80 text-sage/50" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-12 lg:px-10">
        <Reveal className="lg:col-span-5">
          <div className="arch overflow-hidden shadow-soft">
            <img
              src={about}
              alt="Nityam Ayurveda consultation room with Sanskrit verse wall arch"
              loading="lazy"
              width={1024}
              height={1280}
              className="aspect-[4/5] w-full object-cover transition-transform duration-[2000ms] hover:scale-105"
            />
          </div>
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading
            eyebrow="The Ayurvedic Approach"
            title={
              <>
                Wellness begins with <em>understanding the individual.</em>
              </>
            }
          />
          <Reveal delay={0.15}>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              <p>
                Ayurveda sees each person as unique — with their own constitution, rhythms and
                needs. Rather than a one-size-fits-all programme, care here begins with listening.
              </p>
              <p>
                Through unhurried consultation, we look at your concerns alongside diet, sleep,
                digestion, stress and daily routine, and shape an individualized plan that may
                include lifestyle guidance, Ayurvedic support and, where appropriate, Panchkarma
                therapies.
              </p>
            </div>

            {/* Illuminated Manuscript Card - Sushruta Samhita Definition of Health */}
            <div className="relative mt-10 overflow-hidden rounded-xl border border-earth/20 bg-gradient-to-br from-secondary/80 via-background to-secondary/50 p-8 shadow-md">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold/60 rounded-tl-xl" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-gold/60 rounded-tr-xl" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-gold/60 rounded-bl-xl" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold/60 rounded-br-xl" />

              <div className="text-center">
                <p className="eyebrow text-earth tracking-widest text-[0.65rem] mb-2">
                  — सुश्रुतसंहिता • सूत्रस्थानम् १५/४१ —
                </p>
                <p className="font-sanskrit text-2xl md:text-3xl leading-relaxed text-foreground font-medium">
                  "समदोषः समाग्निश्च समधातुमलक्रियाः।
                  <br />
                  प्रसन्नात्मेन्द्रियमनाः स्वस्थ इत्यभिधीयते॥"
                </p>
                <div className="mx-auto my-4 h-px w-28 bg-gradient-to-r from-transparent via-gold to-transparent" />
                <p className="text-sm italic leading-relaxed text-muted-foreground max-w-lg mx-auto">
                  "True health is attained when doshas, digestive agni, tissues, and excretions are
                  in harmony, accompanied by contentment of soul, senses, and mind."
                </p>
              </div>
            </div>

            <a
              href="#panchkarma"
              className="group mt-10 inline-flex items-center gap-3 text-[0.8rem] font-semibold uppercase tracking-[0.2em] text-primary"
            >
              Discover Our Approach{" "}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Vaidya() {
  return (
    <section id="vaidya" className="bg-card py-28 lg:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <Reveal className="relative">
          <div className="absolute -left-4 -top-4 h-full w-full rounded-md border border-gold/50" />
          <img
            src={vaidya}
            alt={`Portrait of ${clinic.vaidya}`}
            loading="lazy"
            width={1024}
            height={1280}
            className="relative aspect-[4/5] w-full rounded-md object-cover shadow-soft"
          />
          <p className="absolute -bottom-6 right-6 rounded-full bg-primary px-6 py-3 font-display text-lg italic text-primary-foreground">
            Vaidya · Ayurveda
          </p>
        </Reveal>
        <div className="flex flex-col justify-center">
          <SectionHeading
            eyebrow="Meet the Vaidya"
            title={
              <>
                Meet <em>Vaidya Nidhi Pandya</em>
              </>
            }
          />
          <Reveal delay={0.1}>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              {clinic.vaidya} leads the clinic with a calm, attentive approach to Ayurvedic care —
              taking time to understand each person before suggesting any path forward.
            </p>

            {/* Inscribed Shloka Plaque (Matching Consultation Room Photo) */}
            <div className="relative my-8 overflow-hidden rounded-xl border-l-4 border-gold bg-background p-7 shadow-soft border border-border/60">
              <div className="flex items-start gap-4">
                <span className="font-display text-4xl text-gold/50 leading-none">॥</span>
                <div>
                  <p className="font-sanskrit text-2xl md:text-3xl leading-relaxed text-foreground font-medium">
                    व्याधेस्तत्त्वपरिज्ञानं वेदनायाश्च निग्रहः।
                    <br />
                    एतत् वैद्यस्य वैद्यत्वं न वैद्यः प्रभुरायुषः॥
                  </p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-gold">
                    — वैद्यकीय अष्टांगहृदयम् (Clinic Office Inscription)
                  </p>
                  <p className="mt-3 text-sm italic text-muted-foreground leading-relaxed">
                    "Understanding the true nature of disease and relieving suffering is the
                    physician's duty; for a Vaidya is an instrument of healing, while longevity
                    belongs to Nature."
                  </p>
                </div>
              </div>
            </div>

            <p className="eyebrow">Areas of focus</p>
            <p className="mt-3 text-muted-foreground">
              Personalized consultation · Panchkarma · Skin & hair wellness · Women's health ·
              Lifestyle guidance
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Conditions() {
  return (
    <section id="conditions" className="py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Conditions"
            title={
              <>
                Areas We <em>Care For</em>
              </>
            }
          />
          <Reveal>
            <p className="max-w-sm text-muted-foreground">
              Consultation-based, individualized Ayurvedic support across a range of concerns.
            </p>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-px overflow-hidden rounded-md border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {conditions.map((c, i) => {
            const Icon =
              (Icons as unknown as Record<string, Icons.LucideIcon>)[c.icon] ?? Icons.Leaf;
            const wide = i === 0 || i === 7;
            return (
              <Reveal
                key={c.title}
                delay={(i % 4) * 0.08}
                className={cn(
                  "group bg-background p-8 transition-colors duration-700 hover:bg-primary lg:p-10",
                  wide && "lg:col-span-2",
                )}
              >
                <Icon
                  className="h-7 w-7 text-earth transition-colors duration-700 group-hover:text-gold"
                  strokeWidth={1.2}
                />
                <h3 className="mt-10 text-2xl text-foreground transition-colors duration-700 group-hover:text-primary-foreground md:text-3xl">
                  {c.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground transition-colors duration-700 group-hover:text-primary-foreground/75">
                  {c.text}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
