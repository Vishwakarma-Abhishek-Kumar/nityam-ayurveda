import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Instagram,
  Quote,
} from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { approach, clinic, conditions, faqs, journey, nav, steps, testimonials } from "@/data/site";
import { Btn, Reveal, SectionHeading, Sprig } from "./ui";
import panchkarma from "@/assets/panchkarma.jpg";
import logoWhite from "@/assets/logo-white.png";
import logoIcon from "@/assets/logo-icon.png";

export function Panchkarma() {
  return (
    <section
      id="panchkarma"
      className="relative overflow-hidden bg-primary py-28 text-primary-foreground lg:py-40"
    >
      <Sprig className="absolute right-0 top-10 h-96 text-gold/25" />
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <SectionHeading
            light
            eyebrow="Panchkarma"
            title={
              <>
                Panchkarma, <em>Personalized</em> for You
              </>
            }
            intro="Panchkarma is a group of classical Ayurvedic therapies. Here, it is never a fixed package — whether and how it is used depends entirely on your individual assessment."
          />
          <Reveal delay={0.2} className="mt-12">
            <div className="arch overflow-hidden">
              <img
                src={panchkarma}
                alt="Warm herbal oil poured from a brass vessel during Ayurvedic therapy"
                loading="lazy"
                width={1024}
                height={1280}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>

            {/* Classical Body Purification Shloka Card */}
            <div className="relative mt-8 overflow-hidden rounded-xl border border-gold/40 bg-gradient-to-br from-primary-foreground/15 to-primary-foreground/5 p-6 backdrop-blur-md shadow-md">
              <div className="flex items-center gap-3">
                <span className="text-gold text-lg">❀</span>
                <p className="font-sanskrit text-2xl md:text-3xl text-gold font-medium">
                  "शरीरमाद्यं खलु धर्मसाधनम्॥"
                </p>
              </div>
              <p className="mt-2 text-xs italic text-primary-foreground/80 pl-7">
                "The body is the sacred, primary vessel for all life's purpose and vitality." —
                Classical Wisdom
              </p>
            </div>
          </Reveal>
        </div>
        <ol className="lg:col-span-6 lg:col-start-7 lg:pt-24">
          {journey.map((j, i) => (
            <Reveal key={j.n} delay={i * 0.08}>
              <li className="group grid grid-cols-[4rem_1fr] gap-4 border-t border-primary-foreground/20 py-8 last:border-b">
                <span className="font-display text-3xl italic text-gold">{j.n}</span>
                <div>
                  <h3 className="text-3xl transition-transform duration-700 group-hover:translate-x-2 md:text-4xl">
                    {j.title}
                  </h3>
                  <p className="mt-2 text-primary-foreground/70">{j.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Approach() {
  return (
    <section className="py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          center
          eyebrow="Why This Approach"
          title={
            <>
              Slow, attentive, <em>and personal.</em>
            </>
          }
        />
        <div className="mt-20 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {approach.map((a, i) => (
            <Reveal key={a.title} delay={(i % 3) * 0.1}>
              <div className="h-px w-12 bg-gold" />
              <h3 className="mt-6 text-3xl">{a.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{a.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="bg-secondary py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          center
          eyebrow="How It Works"
          title={
            <>
              Four gentle <em>steps</em>
            </>
          }
        />
        <div className="relative mt-20 grid gap-12 md:grid-cols-4 md:gap-6">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute left-0 right-0 top-8 hidden h-px origin-left bg-earth/40 md:block"
          />
          {steps.map((s, i) => (
            <Reveal key={s} delay={0.3 + i * 0.2} className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-earth/40 bg-background font-display text-2xl italic text-earth">
                0{i + 1}
              </div>
              <h3 className="mt-6 text-2xl">{s}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i] ?? testimonials[0]!;
  const go = (d: number) => setI((i + d + testimonials.length) % testimonials.length);
  return (
    <section className="py-28 lg:py-40">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="eyebrow">Patient Stories</p>
        <Quote className="mx-auto mt-10 h-10 w-10 text-gold" strokeWidth={1} />
        <div className="min-h-[12rem]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.7 }}
            >
              <blockquote className="mt-8 font-display text-3xl italic leading-snug md:text-5xl">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-8 text-sm uppercase tracking-[0.2em] text-muted-foreground">
                {t.name} · {t.detail}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            aria-label="Previous"
            onClick={() => go(-1)}
            className="rounded-full border p-3 transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-sm text-muted-foreground">
            {i + 1} / {testimonials.length}
          </span>
          <button
            aria-label="Next"
            onClick={() => go(1)}
            className="rounded-full border p-3 transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="bg-card py-28 lg:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Questions, <em>answered.</em>
              </>
            }
          />
        </div>
        <Reveal className="lg:col-span-7 lg:col-start-6">
          <Accordion type="single" collapsible>
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`f${i}`} className="border-border">
                <AccordionTrigger className="py-6 text-left font-display text-xl font-medium hover:no-underline md:text-2xl">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-earth py-28 text-center text-ivory lg:py-36">
      <Sprig className="absolute left-8 top-8 h-60 text-ivory/20" />
      <Sprig className="absolute bottom-8 right-8 h-60 rotate-180 text-ivory/20" />
      <Reveal className="relative mx-auto max-w-3xl px-6">
        <h2 className="text-5xl leading-tight md:text-7xl">
          Begin Your <em>Ayurvedic</em> Wellness Journey
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-ivory/80 md:text-lg">
          Take the first step toward a more personalized approach to your wellbeing.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Btn href="#book" variant="light">
            Book a Consultation
          </Btn>
          <Btn href="#contact" variant="ghostLight">
            Contact the Clinic
          </Btn>
        </div>
      </Reveal>
    </section>
  );
}

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s-]{7,20}$/, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email").max(255),
  age: z.coerce.number().int().min(1, "Enter a valid age").max(120, "Enter a valid age"),
  concern: z.string().min(1, "Please choose a concern"),
  date: z.string().min(1, "Choose a date"),
  time: z.string().min(1, "Choose a time"),
  message: z.string().max(1000).optional(),
});
export type BookingRequest = z.infer<typeof schema>;

// Hook point: connect to WhatsApp, email, API or calendar here later.
async function submitBooking(data: BookingRequest) {
  console.info("Booking request", data);
}

function F({
  name,
  label,
  err,
  children,
}: {
  name: string;
  label: string;
  err?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <label className="block" htmlFor={name}>
      <span className="eyebrow text-[0.65rem]">{label}</span>
      {children}
      {err && <span className="mt-1 block text-xs text-destructive">{err}</span>}
    </label>
  );
}

const field =
  "w-full border-0 border-b border-border bg-transparent px-0 py-3 text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-0 transition-colors";

export function Booking() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = schema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!res.success) {
      const errs: Record<string, string> = {};
      res.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    await submitBooking(res.data);
    setSent(true);
    toast.success("Thank you — your request has been received.");
  };
  return (
    <section id="book" className="py-28 lg:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="Book"
            title={
              <>
                Request a <em>consultation</em>
              </>
            }
            intro="Share a few details and the clinic will get in touch to confirm your appointment."
          />
        </div>
        <Reveal className="lg:col-span-7 lg:col-start-6">
          {sent ? (
            <div className="rounded-md bg-card p-12 text-center">
              <h3 className="text-4xl">Thank you.</h3>
              <p className="mt-4 text-muted-foreground">
                Your request has been received. The clinic will contact you to confirm.
              </p>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              noValidate
              className="grid gap-8 rounded-md bg-card p-8 md:grid-cols-2 md:p-12"
            >
              <F err={errors["name"]} name="name" label="Full Name">
                <input name="name" className={field} placeholder="Your name" />
              </F>
              <F err={errors["phone"]} name="phone" label="Phone Number">
                <input name="phone" type="tel" className={field} placeholder="+91" />
              </F>
              <F err={errors["email"]} name="email" label="Email">
                <input name="email" type="email" className={field} placeholder="you@example.com" />
              </F>
              <F err={errors["age"]} name="age" label="Age">
                <input name="age" type="number" className={field} placeholder="Age" />
              </F>
              <div className="md:col-span-2">
                <F err={errors["concern"]} name="concern" label="Main Concern">
                  <select name="concern" defaultValue="" className={field}>
                    <option value="" disabled>
                      Select a concern
                    </option>
                    {conditions.map((c) => (
                      <option key={c.title}>{c.title}</option>
                    ))}
                    <option>Panchkarma</option>
                    <option>Other</option>
                  </select>
                </F>
              </div>
              <F err={errors["date"]} name="date" label="Preferred Date">
                <input name="date" type="date" className={field} />
              </F>
              <F err={errors["time"]} name="time" label="Preferred Time">
                <select name="time" defaultValue="" className={field}>
                  <option value="" disabled>
                    Select a time
                  </option>
                  <option>Morning</option>
                  <option>Afternoon</option>
                  <option>Evening</option>
                </select>
              </F>
              <div className="md:col-span-2">
                <F err={errors["message"]} name="message" label="Message">
                  <textarea
                    name="message"
                    rows={3}
                    className={field}
                    placeholder="Anything you'd like the Vaidya to know"
                  />
                </F>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="rounded-full bg-primary px-8 py-4 text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-colors duration-500 hover:bg-earth"
                >
                  Request Consultation
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export function Contact() {
  const items = [
    { icon: MapPin, label: "Address", value: clinic.address },
    { icon: Phone, label: "Phone", value: clinic.phone },
    { icon: MessageCircle, label: "WhatsApp", value: clinic.whatsapp },
    { icon: Mail, label: "Email", value: clinic.email },
    { icon: Clock, label: "Opening Hours", value: clinic.hours },
  ];
  return (
    <section id="contact" className="bg-secondary py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Visit <em>{clinic.visitName}</em>
            </>
          }
          className="max-w-4xl"
        />
        <div className="mt-16 grid gap-px overflow-hidden rounded-md bg-border sm:grid-cols-2 lg:grid-cols-5">
          {items.map((it) => (
            <div key={it.label} className="bg-background p-8">
              <it.icon className="h-5 w-5 text-earth" strokeWidth={1.3} />
              <p className="eyebrow mt-6 text-[0.65rem]">{it.label}</p>
              <p className="mt-2 text-foreground">{it.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Btn href={clinic.mapsUrl}>Get Directions</Btn>
          <Btn href={`https://wa.me/${clinic.whatsapp.replace(/\D/g, "")}`} variant="outline">
            Chat on WhatsApp
          </Btn>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <>
      {/* Universal Wellness Sanskrit Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-emerald-950 via-primary to-emerald-950 py-16 text-center text-primary-foreground shadow-lg border-y border-gold/30">
        <Sprig className="absolute -left-10 top-0 h-44 text-gold/20" />
        <Sprig className="absolute -right-10 bottom-0 h-44 text-gold/20" />
        <div className="relative mx-auto max-w-4xl px-6">
          <p className="eyebrow text-gold text-[0.68rem] tracking-[0.3em] mb-3">
            आयुर्वेद प्रार्थना • Universal Wellness Prayer
          </p>
          <p className="font-sanskrit text-2xl sm:text-3xl md:text-4xl leading-relaxed text-amber-100 font-medium drop-shadow-sm">
            "सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः।
            <br className="sm:hidden" /> सर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत्॥"
          </p>
          <div className="mx-auto my-5 h-px w-36 bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
          <p className="text-xs md:text-sm font-light uppercase tracking-[0.25em] text-gold/90">
            May all beings be happy, free from illness, and filled with peace.
          </p>
        </div>
      </section>

      <footer className="bg-foreground pt-24 text-ivory/80">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <a href="#top" className="inline-flex items-center gap-4 mb-6 group">
              <img
                src={logoIcon}
                alt={clinic.name}
                className="h-14 w-14 rounded-full object-cover shadow-lg border border-gold/30"
              />
              <div className="flex flex-col">
                <span className="font-display text-3xl font-bold tracking-wide text-ivory">
                  NITYAM
                </span>
                <span className="text-[0.68rem] font-medium uppercase tracking-[0.26em] text-gold mt-0.5">
                  AYURVEDA CLINIC
                </span>
              </div>
            </a>
            <p className="max-w-sm leading-relaxed text-ivory/80">
              Personalized Ayurvedic care and Panchkarma under the guidance of {clinic.vaidya}.
            </p>
            <a
              href={clinic.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="mt-6 inline-flex rounded-full border border-ivory/30 p-3 transition-colors hover:bg-ivory hover:text-foreground"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
          <div className="lg:col-span-2">
            <p className="eyebrow text-gold">Explore</p>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="hover:text-ivory">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <p className="eyebrow text-gold">Care</p>
            <ul className="mt-5 space-y-3">
              {conditions.slice(0, 6).map((c) => (
                <li key={c.title}>
                  <a href="#conditions" className="hover:text-ivory">
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <p className="eyebrow text-gold">Contact</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>{clinic.phone}</li>
              <li>{clinic.email}</li>
              <li>{clinic.address}</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-20 max-w-7xl border-t border-ivory/15 px-6 py-8 text-xs leading-relaxed text-ivory/55 lg:px-10">
          <p>
            <strong className="text-ivory/75">Medical disclaimer:</strong> Information on this
            website is for general educational purposes and is not a substitute for professional
            medical advice, diagnosis or treatment. Ayurvedic care is individualized and results
            vary. Do not stop or change prescribed medication without consulting your doctor.
          </p>
          <div className="mt-6 flex flex-wrap justify-between gap-4">
            <p>
              © {new Date().getFullYear()} {clinic.name}
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-ivory">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-ivory">
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
