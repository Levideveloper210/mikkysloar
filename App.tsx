import React, { useEffect, useState } from "react";
import {
  Sun, Phone, Mail, MapPin, Clock, Menu, X, ChevronRight, ShieldCheck, BadgeCheck,
  HeartHandshake, Headset, Zap, Package, Wrench, Lightbulb, BatteryCharging,
  SlidersHorizontal, Plug, Star, Check, ArrowRight, MessageCircle, Navigation,
  Quote, Sparkles, Home, Building2, PanelTop, AlertCircle,
} from "lucide-react";

const PHONE_DISPLAY = "0814 929 1768";
const PHONE_TEL = "tel:+2348149291768";
const EMAIL = "Micky&Kenji247@gmail.com";
const ADDRESS = "Plot 20/24 Umez Eronini Street, opposite Ikenegbu Girls Secondary School, Ikenegbu Layout, Owerri 460281, Imo State, Nigeria";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Plot+20%2F24+Umez+Eronini+Street+Ikenegbu+Layout+Owerri";
const WA_BASE = "https://wa.me/2348149291768";
const wa = (msg: string) => `${WA_BASE}?text=${encodeURIComponent(msg)}`;
const WA_HELLO = "https://wa.me/2348149291768?text=Hello%20Micky%20%26%20Kenji%20Solar!%20I%20would%20like%20to%20make%20an%20enquiry";
const MAPS_EMBED = "https://www.google.com/maps?q=Umez%20Eronini%20Street%2C%20Ikenegbu%20Layout%2C%20Owerri%2C%20Imo%20State&output=embed";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  { icon: PanelTop, title: "Solar Panel Installation", desc: "A planned, tidy installation approach for homes and businesses, with panels positioned to make the most of available sunlight.", msg: "Hello, I would like to enquire about Solar Panel Installation." },
  { icon: Zap, title: "Solar Power System Solutions", desc: "Complete solar power setups put together around how you use electricity day to day — for a home, office, or business premises.", msg: "Hello, I would like to enquire about Solar Power System Solutions." },
  { icon: Package, title: "Solar Equipment Supply", desc: "Solar equipment supplied for your project, with guidance on choosing the right category of equipment for your needs.", msg: "Hello, I would like to enquire about Solar Equipment Supply." },
  { icon: Wrench, title: "Solar System Maintenance", desc: "Checks and care to help keep an existing solar system running as expected, with faults and concerns reviewed with you.", msg: "Hello, I would like to enquire about Solar System Maintenance." },
  { icon: Lightbulb, title: "Solar Energy Consultation", desc: "A straightforward conversation about your power needs, the options available, and the questions to ask before you decide.", msg: "Hello, I would like to enquire about Solar Energy Consultation." },
];

const PRODUCTS = [
  { icon: Sun, name: "Solar Panels", desc: "Panels that capture sunlight and turn it into usable electricity for your home or business.", msg: "Hello, I would like to enquire about Solar Panels. Please share the available options." },
  { icon: Zap, name: "Solar Inverters", desc: "Inverters that convert solar power into the form of electricity used by everyday appliances.", msg: "Hello, I would like to enquire about Solar Inverters. Please share the available options." },
  { icon: BatteryCharging, name: "Solar Batteries", desc: "Batteries that store solar energy so power is available when sunlight is not.", msg: "Hello, I would like to enquire about Solar Batteries. Please share the available options." },
  { icon: SlidersHorizontal, name: "Charge Controllers", desc: "Controllers that help manage charging between panels, batteries, and the rest of the system.", msg: "Hello, I would like to enquire about Charge Controllers. Please share the available options." },
  { icon: Plug, name: "Solar Accessories", desc: "The fittings, cables, and accessories that support a complete and tidy solar installation.", msg: "Hello, I would like to enquire about Solar Accessories. Please share the available options." },
];

const TESTIMONIALS = [
  { name: "Iweho Ifeoma", quote: "Trusted, reliable and dependable. With a good working relationship and excellent customer care services.", initial: "I" },
  { name: "Felxfame Enisire", quote: "They are the best when it comes to solar installation and solar powered electronics devices.", initial: "F" },
  { name: "BEN", quote: "Great company with quality products.", initial: "B" },
];

function Stars() {
  return <div className="flex gap-0.5 text-[#F97316]" aria-label="5 out of 5 stars"><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /></div>;
}

function PanelVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-[1.5rem] bg-[var(--navy)] p-4 sm:p-5 shadow-2xl" aria-hidden="true">
      <div className="panel-field absolute inset-0 opacity-90" />
      <div className="relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-white"><Sun size={14} className="text-[#F97316]" /> ROOFTOP SOLAR</div>
          <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-[#F97316] px-3 py-1.5 text-[11px] font-bold text-white"><span className="h-2 w-2 rounded-full bg-white" /> POWER ON</div>
        </div>
        <div className={`mt-4 grid grid-cols-3 gap-2.5 sm:gap-3 ${compact ? "" : ""}`}>
          {[0,1,2,3,4,5].map((i) => (
            <div key={i} className="panel-tile aspect-[4/3] rounded-xl border border-white/20 shadow-lg flex items-end p-2">
              <span className="block h-1 w-8 rounded-full bg-[#F97316]" />
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <div className="flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-left shadow"><span className="grid h-7 w-7 place-items-center rounded-full bg-orange-100 text-[#F97316]"><Home size={15} /></span><span><span className="block text-[11px] font-bold leading-none">Homes</span><span className="text-[10px] text-slate-600">Steady daytime power</span></span></div>
          <div className="flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-left shadow"><span className="grid h-7 w-7 place-items-center rounded-full bg-blue-100 text-blue-700"><Building2 size={15} /></span><span><span className="block text-[11px] font-bold leading-none">Businesses</span><span className="text-[10px] text-slate-600">Power for work</span></span></div>
        </div>
      </div>
    </div>
  );
}

type Errors = { name?: string; phone?: string; interest?: string; message?: string };

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [touched, setTouched] = useState<{ name?: boolean; phone?: boolean; interest?: boolean; message?: boolean }>({});

  useEffect(() => {
    document.title = "Micky & Kenji Solar Power Resources Limited | Solar Company in Owerri, Imo State";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement("meta"); meta.setAttribute("name", "description"); document.head.appendChild(meta); }
    meta.setAttribute("content", "Micky & Kenji Solar Power Resources Limited — a solar company in Owerri offering solar installation in Owerri, solar energy solutions in Imo State, and solar equipment in Owerri. Enquire on WhatsApp.");
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const validateField = (field: keyof Errors, value: string): string | undefined => {
    if (field === "name") return value.trim().length < 2 ? "Please enter your name (at least 2 characters)." : undefined;
    if (field === "phone") {
      const digits = value.replace(/\D/g, "");
      return digits.length < 7 ? "Please enter a phone number with at least 7 digits." : undefined;
    }
    if (field === "interest") return !value ? "Please choose a service interest." : undefined;
    if (field === "message") return value.trim().length < 10 ? "Please tell us what you need (at least 10 characters)." : undefined;
    return undefined;
  };

  const validateAll = (): Errors => ({
    name: validateField("name", name),
    phone: validateField("phone", phone),
    interest: validateField("interest", interest),
    message: validateField("message", message),
  });

  const handleBlur = (field: keyof Errors) => {
    setTouched((t) => ({ ...t, [field]: true }));
    const value = field === "name" ? name : field === "phone" ? phone : field === "interest" ? interest : message;
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  };

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const next = validateAll();
    const clean: Errors = {};
    (Object.keys(next) as (keyof Errors)[]).forEach((k) => { if (next[k]) clean[k] = next[k]; });
    setErrors(clean);
    setTouched({ name: true, phone: true, interest: true, message: true });
    if (Object.keys(clean).length) return;
    const text = `Hello Micky & Kenji Solar! I would like to make an enquiry.\n\nName: ${name.trim()}\nPhone: ${phone.trim()}\nService interest: ${interest}\nMessage: ${message.trim()}`;
    setSubmitting(true);
    setSubmitted(true);
    window.open(wa(text), "_blank", "noopener");
    setName(""); setPhone(""); setInterest(""); setMessage(""); setErrors({}); setTouched({});
    window.setTimeout(() => setSubmitting(false), 2000);
  };

  const inputClass = (hasError?: boolean) => `w-full rounded-xl border px-3.5 py-3 text-[15px] outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-1 ${hasError ? "border-red-500 focus:border-red-500" : "border-slate-300 focus:border-[#F97316] focus:ring-2 focus:ring-orange-100"}`;

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }} className="min-h-screen bg-white text-slate-900 overflow-x-clip">
      {/* TOP BAR */}
      <div className="bg-[var(--navy-3)] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-2 text-[12.5px] sm:justify-between sm:px-6 lg:px-8">
          <p className="flex items-center gap-1.5"><MapPin size={14} className="text-[#F97316] shrink-0" /><span>Ikenegbu Layout, Owerri</span><span className="hidden sm:inline text-slate-300">•</span><span className="hidden sm:inline">Open until 5 PM</span></p>
          <a href={PHONE_TEL} className="flex items-center gap-1.5 font-semibold hover:text-orange-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded"><Phone size={14} className="text-[#F97316]" /> {PHONE_DISPLAY}</a>
        </div>
      </div>

      {/* STICKY NAV */}
      <header data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#home" className="flex min-w-0 items-center gap-2.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]" aria-label="Micky and Kenji Solar Power Resources Limited — home">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--navy)] text-[#F97316]"><Sun size={24} /></span>
            <span className="min-w-0 leading-none"><span className="block truncate text-[15px] font-extrabold tracking-tight text-[var(--navy)] sm:text-lg">MICKY &amp; KENJI</span><span className="mt-1 block text-[10px] font-semibold tracking-[0.18em] text-[#F97316] sm:text-[11px]">SOLAR POWER RESOURCES LTD</span></span>
          </a>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV.map((n) => <a key={n.href} href={n.href} className="rounded-full px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-orange-50 hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]">{n.label}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <a href={wa("Hello, I would like to get a quote for solar energy solutions.")} target="_blank" rel="noopener" className="hidden items-center gap-1.5 rounded-full bg-[#F97316] px-4 py-2.5 text-sm font-bold text-white shadow hover:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 sm:inline-flex">Get a Quote <ArrowRight size={16} /></a>
            <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"} className="grid h-11 w-11 place-items-center rounded-lg border border-slate-200 text-[var(--navy)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] lg:hidden">{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 lg:hidden" aria-label="Mobile navigation">
            {NAV.map((n) => <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className="flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 py-3 text-[15px] font-semibold text-slate-800 hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]">{n.label}<ChevronRight size={17} className="text-[#F97316]" /></a>)}
            <a href={wa("Hello, I would like to get a quote for solar energy solutions.")} target="_blank" rel="noopener" onClick={() => setMenuOpen(false)} className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] px-4 py-3.5 font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2">Get a Quote <ArrowRight size={18} /></a>
            <a href={PHONE_TEL} onClick={() => setMenuOpen(false)} className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3.5 font-bold text-[var(--navy)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]">Call {PHONE_DISPLAY}</a>
          </nav>
        )}
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="relative scroll-mt-[110px] overflow-hidden bg-[var(--navy)] text-white">
          <div className="panel-field absolute inset-0 opacity-70" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071426]/95 via-[#0A1F3D]/72 to-[#0A1F3D]/25" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
            <div className="max-w-3xl">
              <p className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] sm:text-xs"><span className="h-2 w-2 rounded-full bg-[#F97316]" /> OWERRI • IMO STATE <span className="hidden sm:inline font-medium normal-case tracking-normal text-slate-200">— Solar energy company you can trust</span></p>
              <h1 className="mt-5 text-[34px] sm:text-[52px] lg:text-[60px] font-extrabold leading-tight tracking-tight">Reliable Solar Energy Solutions for a <span className="text-[#F97316]">Brighter Future.</span></h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">Dependable solar solutions and quality service for homes and businesses in Owerri — with clear advice, careful installation, and support you can reach.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={wa("Hello, I would like to get a quote for solar energy solutions.")} target="_blank" rel="noopener" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F97316] px-6 py-3.5 font-bold text-white shadow-lg shadow-orange-900/30 hover:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto">Get a Quote <ArrowRight size={18} /></a>
                <a href={PHONE_TEL} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-[var(--navy)] hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] sm:w-auto"><Phone size={18} /> Call Now</a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-200">
                <span className="flex items-center gap-2"><Check size={17} className="text-[#F97316]" /> Rated by customers on Google</span>
                <span className="flex items-center gap-2"><Check size={17} className="text-[#F97316]" /> Quality products</span>
                <span className="flex items-center gap-2"><Check size={17} className="text-[#F97316]" /> Dependable service</span>
              </div>
              <p className="mt-6 flex items-start gap-2 text-sm text-slate-300"><MapPin size={17} className="mt-0.5 shrink-0 text-[#F97316]" /><span className="[overflow-wrap:anywhere] break-words">{ADDRESS}. Landmark: Trinity Plaza, Ikenegbu, Owerri.</span></p>
            </div>

            <div className="mt-10 grid grid-cols-3 divide-x divide-white/15 overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur sm:max-w-2xl">
              <div className="px-3 py-4 text-center sm:px-6"><p className="text-2xl font-extrabold sm:text-3xl">7</p><p className="mt-1 text-[11px] font-semibold leading-tight text-slate-300 sm:text-xs">Google Reviews</p></div>
              <div className="px-3 py-4 text-center sm:px-6"><p className="text-2xl font-extrabold sm:text-3xl">100%</p><p className="mt-1 text-[11px] font-semibold leading-tight text-slate-300 sm:text-xs">Customer Focused</p></div>
              <div className="px-3 py-4 text-center sm:px-6"><p className="text-2xl font-extrabold sm:text-3xl">5 PM</p><p className="mt-1 text-[11px] font-semibold leading-tight text-slate-300 sm:text-xs">Open Until</p></div>
            </div>
          </div>
        </section>

        {/* TRUST */}
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {[
                { icon: ShieldCheck, t: "Dependable Service", d: "Service built around keeping your solar system working and your questions answered." },
                { icon: BadgeCheck, t: "Quality Products", d: "A quality-conscious approach to the equipment recommended for your needs." },
                { icon: HeartHandshake, t: "Customer-Focused", d: "Clear conversations, honest guidance, and care for the people we serve." },
                { icon: Headset, t: "Support When You Need It", d: "Reach us by WhatsApp, phone, or email — and visit us in Ikenegbu Layout." },
              ].map((c) => (
                <article key={c.t} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md sm:p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-orange-100 text-[#F97316]"><c.icon size={22} /></span>
                  <h3 className="mt-4 text-base font-bold text-[var(--navy)]">{c.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="scroll-mt-[110px] bg-slate-50 py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
            <div className="min-w-0">
              <p className="text-xs font-bold tracking-[0.2em] text-[#F97316]">ABOUT US</p>
              <h2 className="mt-3 text-[clamp(1.7rem,4vw,2.6rem)] font-extrabold leading-tight text-[var(--navy)]">Solar energy, delivered with care in Owerri.</h2>
              <p className="mt-4 leading-relaxed text-slate-600">Micky &amp; Kenji Solar Power Resources Limited is a solar energy company based in Owerri, Imo State. We help homes and businesses explore solar power — from understanding the options, to choosing equipment, to installation and ongoing care.</p>
              <p className="mt-3 leading-relaxed text-slate-600">Our focus is simple: dependable service, quality-conscious solutions, and customer care that makes the process easy to understand.</p>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {["Quality-conscious solutions", "Professional installation approach", "Customer care", "Local support in Owerri"].map((x) => <li key={x} className="flex items-center gap-2 text-sm font-semibold text-slate-800"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#F97316] text-white"><Check size={14} /></span><span className="break-words">{x}</span></li>)}
              </ul>
              <a href={WA_HELLO} target="_blank" rel="noopener" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--navy)] px-5 py-3 font-bold text-white hover:bg-[#0E2A52] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 sm:w-auto">Chat with us on WhatsApp <MessageCircle size={18} /></a>
            </div>
            <div className="relative min-w-0">
              <div className="dot-grid absolute left-0 top-0 h-24 w-24 rounded-3xl" aria-hidden="true" />
              <div className="relative aspect-[4/3] w-full max-w-full overflow-hidden rounded-[1.5rem] bg-[var(--navy)] shadow-2xl">
                <div className="panel-field absolute inset-0" aria-hidden="true" />
                <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-white">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-[#F97316]"><Sun size={36} /></span>
                  <p className="text-lg font-extrabold">Rooftop solar in Owerri</p>
                  <p className="max-w-xs text-sm leading-relaxed text-slate-200">Panels positioned to make the most of available sunlight for your home or business.</p>
                </div>
              </div>
              <div className="float-soft absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl sm:left-6"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange-100 text-[#F97316]"><Star size={20} fill="currentColor" /></span><span className="min-w-0"><span className="block text-sm font-extrabold">7 Google Reviews</span><span className="block text-xs text-slate-600">Rated by customers on Google</span></span></div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="scroll-mt-[110px] bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] text-[#F97316]">SERVICES</p>
              <h2 className="mt-3 text-[clamp(1.7rem,4vw,2.6rem)] font-extrabold leading-tight text-[var(--navy)]">What we can help with</h2>
              <p className="mt-3 leading-relaxed text-slate-600">The categories below are proposed service categories. Enquire on WhatsApp and we will talk through what fits your needs.</p>
            </div>
            <div className="mt-9 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s, i) => (
                <article key={s.title} className={`flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-lg sm:p-6 ${i === 4 ? "md:col-span-2 lg:col-span-1" : ""}`}>
                  <div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--navy)] text-[#F97316]"><s.icon size={24} /></span><span className="text-sm font-extrabold text-slate-300">0{i + 1}</span></div>
                  <h3 className="mt-5 text-lg font-bold text-[var(--navy)]">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                  <a href={wa(s.msg)} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#F97316] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded">Enquire on WhatsApp <ArrowRight size={16} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section id="products" className="scroll-mt-[110px] bg-[var(--cream)] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
              <div className="max-w-2xl"><p className="text-xs font-bold tracking-[0.2em] text-[#F97316]">PRODUCTS</p><h2 className="mt-3 text-[clamp(1.7rem,4vw,2.6rem)] font-extrabold leading-tight text-[var(--navy)]">Solar equipment, explained simply</h2><p className="mt-3 leading-relaxed text-slate-600">Browse the equipment categories below. Ask us about the options available — we will help you compare them in plain language.</p></div>
              <a href={WA_HELLO} target="_blank" rel="noopener" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--navy)] px-5 py-3 text-sm font-bold text-white hover:bg-[#0E2A52] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 sm:w-auto">Ask about equipment <ArrowRight size={16} /></a>
            </div>
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {PRODUCTS.map((p, i) => (
                <article key={p.name} className={`overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm hover:shadow-lg ${i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
                  <div className="panel-field relative flex aspect-[16/7] w-full items-end justify-between overflow-hidden p-5">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#F97316] shadow"><p.icon size={26} /></span>
                    <span className="rounded-full bg-[#F97316] px-3 py-1 text-[11px] font-bold text-white">ENQUIRE TODAY</span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-bold text-[var(--navy)]">{p.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.desc}</p>
                    <a href={wa(p.msg)} target="_blank" rel="noopener" className="mt-4 flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#F97316] px-4 py-3 text-sm font-bold text-white hover:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"><MessageCircle size={17} /> Enquire about {p.name}</a>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-5 text-center text-xs text-slate-600">Availability, specifications, and pricing are confirmed on enquiry — please ask on WhatsApp for the current options.</p>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="bg-[var(--navy)] py-14 text-white sm:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
            <div className="min-w-0">
              <p className="text-xs font-bold tracking-[0.2em] text-[#F97316]">WHY CHOOSE US</p>
              <h2 className="mt-3 text-[clamp(1.7rem,4vw,2.6rem)] font-extrabold leading-tight">A calmer way to go solar.</h2>
              <p className="mt-4 leading-relaxed text-slate-300">Going solar is a big decision. We aim to make it clear, unhurried, and easy to ask questions at every step.</p>
              <ul className="mt-7 space-y-4">
                {[
                  { t: "Dependable service", d: "We show up, listen, and follow through on what we agree." },
                  { t: "Quality-conscious solutions", d: "Equipment choices guided by your needs — not by pressure." },
                  { t: "Professional customer support", d: "Reach a real person by WhatsApp, phone, or email." },
                  { t: "Reliable solar energy options", d: "Options explained in plain language, so you can decide with confidence." },
                ].map((b) => <li key={b.t} className="flex gap-3"><span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#F97316] text-white"><Check size={15} /></span><span className="min-w-0"><span className="block font-bold">{b.t}</span><span className="mt-0.5 block text-sm leading-relaxed text-slate-300">{b.d}</span></span></li>)}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a href={wa("Hello, I would like to get a quote for solar energy solutions.")} target="_blank" rel="noopener" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F97316] px-5 py-3 font-bold text-white hover:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto">Get a Quote <ArrowRight size={17} /></a><a href={PHONE_TEL} className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 px-5 py-3 font-bold hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"><Phone size={17} /> Call Now</a></div>
            </div>
            <PanelVisual compact />
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="scroll-mt-[110px] bg-slate-50 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold tracking-[0.2em] text-[#F97316]">TESTIMONIALS</p>
              <h2 className="mt-3 text-[clamp(1.7rem,4vw,2.6rem)] font-extrabold leading-tight text-[var(--navy)]">What our customers say</h2>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm"><span className="font-extrabold text-[#F97316]">G</span> Google • 7 reviews</p>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <figure key={t.name} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <Quote size={28} className="text-[#F97316]" aria-hidden="true" />
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-slate-700">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--navy)] font-extrabold text-[#F97316]">{t.initial}</span>
                    <span className="min-w-0"><span className="block break-words font-bold text-[var(--navy)]">{t.name}</span><span className="mt-1 block"><Stars /></span></span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-[110px] bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl"><p className="text-xs font-bold tracking-[0.2em] text-[#F97316]">CONTACT</p><h2 className="mt-3 text-[clamp(1.7rem,4vw,2.6rem)] font-extrabold leading-tight text-[var(--navy)]">Talk to us about solar</h2><p className="mt-3 leading-relaxed text-slate-600">Call, email, visit, or send an enquiry on WhatsApp. We will get back to you and talk through the next step.</p></div>
            <div className="mt-9 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-5">
              <div className="space-y-4 lg:col-span-2">
                <div className="rounded-3xl border border-slate-200 p-5 shadow-sm sm:p-6">
                  <a href={PHONE_TEL} className="flex items-center gap-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-orange-100 text-[#F97316]"><Phone size={20} /></span><span className="min-w-0"><span className="block text-xs font-semibold text-slate-600">Phone</span><span className="block break-words font-bold text-[var(--navy)]">{PHONE_DISPLAY}</span></span></a>
                  <a href={`mailto:${EMAIL}`} className="mt-4 flex items-center gap-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-orange-100 text-[#F97316]"><Mail size={20} /></span><span className="min-w-0"><span className="block text-xs font-semibold text-slate-600">Email</span><span className="block break-all font-bold text-[var(--navy)] [overflow-wrap:anywhere]">{EMAIL}</span></span></a>
                  <p className="mt-4 flex gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-orange-100 text-[#F97316]"><MapPin size={20} /></span><span className="min-w-0"><span className="block text-xs font-semibold text-slate-600">Address</span><span className="mt-0.5 block break-words text-sm font-semibold leading-relaxed [overflow-wrap:anywhere]">{ADDRESS}</span></span></p>
                  <p className="mt-4 flex gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-orange-100 text-[#F97316]"><Clock size={20} /></span><span className="min-w-0"><span className="block text-xs font-semibold text-slate-600">Hours</span><span className="block text-sm font-semibold">Open until 5 PM</span><span className="block text-sm text-slate-600">Landmark: Trinity Plaza, Ikenegbu, Owerri</span></span></p>
                </div>
                <div className="rounded-3xl bg-[var(--navy)] p-5 text-white sm:p-6">
                  <p className="flex items-center gap-2 font-bold"><Navigation size={18} className="text-[#F97316]" /> Find us in Ikenegbu Layout</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">Open the location in Google Maps for directions to Trinity Plaza, Ikenegbu, Owerri.</p>
                  <a href={MAPS_URL} target="_blank" rel="noopener" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-[var(--navy)] hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] sm:w-auto">Open in Google Maps <ArrowRight size={16} /></a>
                  <iframe title="Map — Micky & Kenji Solar, Ikenegbu, Owerri" src={MAPS_EMBED} loading="lazy" className="mt-4 h-[300px] w-full rounded-2xl border-0 sm:h-[380px]" />
                  <p className="mt-3 text-xs leading-relaxed text-slate-300">If the map does not load, use the link above for directions.</p>
                </div>
                <a href={WA_HELLO} target="_blank" rel="noopener" className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 font-bold text-white shadow hover:bg-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"><MessageCircle size={19} /> Chat on WhatsApp</a>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-3">
                <h3 className="text-xl font-bold text-[var(--navy)]">Send an enquiry</h3>
                <p className="mt-1 text-sm text-slate-600">Fill in the form — it will open WhatsApp with your details ready to send.</p>
                {submitted && <div role="status" aria-live="polite" className="mt-4 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm leading-relaxed text-green-900"><strong>Opening WhatsApp — your enquiry is ready to send. Nothing is stored on this website.</strong> Review your message in WhatsApp and press send. If it did not open, use the WhatsApp button on this page.</div>}
                <form onSubmit={submitForm} noValidate className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div><label htmlFor="name" className="mb-1.5 block text-sm font-semibold">Name <span aria-hidden="true">*</span></label><input id="name" name="name" type="text" value={name} onChange={(e) => setName(e.target.value)} onBlur={() => handleBlur("name")} autoComplete="name" aria-invalid={!!errors.name} className={inputClass(!!errors.name)} placeholder="Your full name" />{touched.name && errors.name && <p role="alert" aria-live="polite" className="mt-1 flex items-start gap-1.5 text-xs font-semibold text-red-600"><AlertCircle size={14} className="mt-0.5 shrink-0" />{errors.name}</p>}</div>
                  <div><label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">Phone <span aria-hidden="true">*</span></label><input id="phone" name="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} onBlur={() => handleBlur("phone")} autoComplete="tel" inputMode="tel" aria-invalid={!!errors.phone} className={inputClass(!!errors.phone)} placeholder="Your phone number" />{touched.phone && errors.phone && <p role="alert" aria-live="polite" className="mt-1 flex items-start gap-1.5 text-xs font-semibold text-red-600"><AlertCircle size={14} className="mt-0.5 shrink-0" />{errors.phone}</p>}</div>
                  <div className="sm:col-span-2"><label htmlFor="interest" className="mb-1.5 block text-sm font-semibold">Service Interest <span aria-hidden="true">*</span></label><select id="interest" name="interest" value={interest} onChange={(e) => setInterest(e.target.value)} onBlur={() => handleBlur("interest")} autoComplete="off" aria-invalid={!!errors.interest} className={inputClass(!!errors.interest)}><option value="">Select a service interest</option><option>Installation</option><option>Equipment Supply</option><option>Maintenance</option><option>Consultation</option><option>Other</option></select>{touched.interest && errors.interest && <p role="alert" aria-live="polite" className="mt-1 flex items-start gap-1.5 text-xs font-semibold text-red-600"><AlertCircle size={14} className="mt-0.5 shrink-0" />{errors.interest}</p>}</div>
                  <div className="sm:col-span-2"><label htmlFor="message" className="mb-1.5 block text-sm font-semibold">Message <span aria-hidden="true">*</span></label><textarea id="message" name="message" value={message} onChange={(e) => setMessage(e.target.value)} onBlur={() => handleBlur("message")} rows={5} autoComplete="off" aria-invalid={!!errors.message} className={`${inputClass(!!errors.message)} resize-y`} placeholder="Tell us about your home or business and what you need..." />{touched.message && errors.message && <p role="alert" aria-live="polite" className="mt-1 flex items-start gap-1.5 text-xs font-semibold text-red-600"><AlertCircle size={14} className="mt-0.5 shrink-0" />{errors.message}</p>}</div>
                  <button type="submit" disabled={submitting} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#F97316] px-6 py-3.5 font-bold text-white shadow hover:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2">{submitting ? "Opening WhatsApp…" : "Send enquiry on WhatsApp"} <ArrowRight size={18} /></button>
                  <p className="text-xs leading-relaxed text-slate-600 sm:col-span-2">This form is not stored or emailed. It opens WhatsApp with your details pre-filled so you can review and send it yourself.</p>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-white pb-14 sm:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[2rem] bg-[var(--navy)] px-6 py-12 text-center text-white sm:px-10 sm:py-16">
              <div className="relative mx-auto max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-4 py-1.5 text-xs font-bold tracking-wide"><Sparkles size={15} /> READY WHEN YOU ARE</span>
                <h2 className="mt-5 text-[clamp(1.7rem,4vw,2.6rem)] font-extrabold leading-tight">Ready to power your home or business with solar?</h2>
                <p className="mx-auto mt-4 max-w-xl leading-relaxed text-slate-200">Tell us what you need, and we will talk you through the options — clearly, and at your pace.</p>
                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap"><a href={wa("Hello, I would like to get a quote for solar energy solutions.")} target="_blank" rel="noopener" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F97316] px-6 py-3.5 font-bold text-white hover:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto">Get a Quote <ArrowRight size={18} /></a><a href={PHONE_TEL} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-[var(--navy)] hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] sm:w-auto"><Phone size={18} /> Call Now</a></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[var(--navy-3)] pb-24 text-slate-300 sm:pb-0">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="min-w-0"><p className="flex items-center gap-2 font-extrabold text-white"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#F97316] text-white"><Sun size={20} /></span> MICKY &amp; KENJI</p><p className="mt-1 text-xs font-semibold tracking-[0.18em] text-[#F97316]">SOLAR POWER RESOURCES LTD</p><p className="mt-4 text-sm leading-relaxed">Dependable solar solutions and quality service for homes and businesses in Owerri, Imo State.</p><a href={WA_HELLO} target="_blank" rel="noopener" className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"><MessageCircle size={17} /> WhatsApp us</a></div>
          <nav aria-label="Footer navigation"><p className="font-bold text-white">Explore</p><ul className="mt-4 space-y-2.5 text-sm">{NAV.map((n) => <li key={n.href}><a href={n.href} className="rounded hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]">{n.label}</a></li>)}</ul></nav>
          <div className="min-w-0"><p className="font-bold text-white">Contact</p><ul className="mt-4 space-y-3 text-sm"><li><a href={PHONE_TEL} className="rounded hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]">{PHONE_DISPLAY}</a></li><li><a href={`mailto:${EMAIL}`} className="break-all rounded hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] [overflow-wrap:anywhere]">{EMAIL}</a></li><li className="break-words [overflow-wrap:anywhere]">{ADDRESS}</li><li>Open until 5 PM • Trinity Plaza, Ikenegbu, Owerri</li></ul></div>
        </div>
        <div className="border-t border-white/10"><p className="mx-auto max-w-7xl px-4 py-5 text-center text-xs sm:px-6 lg:px-8">© 2026 Micky &amp; Kenji Solar Power Resources Limited. All rights reserved.</p></div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a href={WA_HELLO} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="wa-pulse fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 sm:h-[60px] sm:w-[60px]"><MessageCircle size={28} /></a>
    </div>
  );
}
