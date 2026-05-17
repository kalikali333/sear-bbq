"use client";

import { useState, useEffect, useRef } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface MenuItem {
  name: string;
  desc: string;
  price: string;
  badge?: "BESTSELLER" | "NEW" | "SPICY";
  img: string;
}

interface Review {
  name: string;
  text: string;
  initial: string;
  date: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const FEATURED: MenuItem[] = [
  {
    name: "Prime Ribeye",
    desc: "21-day dry-aged, charcoal-seared with rosemary compound butter",
    price: "IQD 28,000",
    badge: "BESTSELLER",
    img: "https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80",
  },
  {
    name: "Smoked Brisket",
    desc: "12-hour mesquite-smoked Texas-style with black pepper bark",
    price: "IQD 35,000",
    badge: "BESTSELLER",
    img: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=600&q=80",
  },
  {
    name: "Tomahawk",
    desc: "1.2 kg bone-in ribeye, wood-fired and served on a sizzle plate",
    price: "IQD 65,000",
    badge: "NEW",
    img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
  },
  {
    name: "BBQ Ribs",
    desc: "Full rack slow-smoked 8 hours, glazed with our signature sauce",
    price: "IQD 32,000",
    badge: "BESTSELLER",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80",
  },
  {
    name: "Smoky Inferno",
    desc: "Double wagyu smash, ghost pepper jack, chipotle aioli",
    price: "IQD 20,000",
    badge: "SPICY",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
  },
  {
    name: "SEAR Grand Platter",
    desc: "Ribs, brisket, half chicken, and signature sides for 3–4",
    price: "IQD 75,000",
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
  },
];

const REVIEWS: Review[] = [
  {
    name: "Ahmed Al-Rashidi",
    initial: "A",
    text: "The ribeye was unlike anything I've had in Baghdad. SEAR BBQ has set a new standard for premium dining in this city.",
    date: "March 2025",
  },
  {
    name: "Sara Khalid",
    initial: "S",
    text: "We ordered the SEAR Platter for four people and everyone was blown away. The smoked brisket alone is worth the visit.",
    date: "February 2025",
  },
  {
    name: "Mohammed Hassan",
    initial: "M",
    text: "The ambiance, the smoke, the sound of meat on the grill — SEAR BBQ delivers a complete sensory experience.",
    date: "January 2025",
  },
  {
    name: "Fatima Al-Jubouri",
    initial: "F",
    text: "I've visited steakhouses across the Middle East and SEAR BBQ is genuinely among the best. Consistent quality, exceptional service.",
    date: "April 2025",
  },
];

const STATS = [
  { num: "12+", label: "Signature Cuts" },
  { num: "5★", label: "Customer Rating" },
  { num: "8h", label: "Slow Smoked" },
  { num: "100%", label: "Premium Cuts" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function GlitchText({ text }: { text: string }) {
  return (
    <span className="relative inline-block group">
      <span className="relative z-10">{text}</span>
      <span
        aria-hidden
        className="absolute inset-0 text-[#FF4500] opacity-0 group-hover:opacity-60 transition-opacity duration-75 translate-x-[2px] -translate-y-[1px] pointer-events-none"
      >
        {text}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 text-cyan-400 opacity-0 group-hover:opacity-40 transition-opacity duration-75 -translate-x-[2px] translate-y-[1px] pointer-events-none"
      >
        {text}
      </span>
    </span>
  );
}

function ScanlineOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] opacity-[0.025]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.8) 2px, rgba(0,0,0,0.8) 4px)",
      }}
    />
  );
}

function NoiseTexture() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9998] opacity-[0.04]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
      }}
    />
  );
}

function Badge({ type }: { type: "BESTSELLER" | "NEW" | "SPICY" }) {
  const styles: Record<string, string> = {
    BESTSELLER: "bg-[#FF4500] text-black",
    NEW: "border border-[#FF4500] text-[#FF4500]",
    SPICY: "bg-red-700 text-white",
  };
  return (
    <span
      className={`text-[9px] font-black tracking-[0.25em] px-2 py-0.5 ${styles[type]}`}
    >
      {type}
    </span>
  );
}

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative overflow-hidden border border-white/5 bg-[#0f0f0f] transition-all duration-500 hover:border-[#FF4500]/40 cursor-pointer"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#FF4500]/60 z-10" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#FF4500]/60 z-10" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#FF4500]/20 z-10" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#FF4500]/20 z-10" />

      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-50 group-hover:brightness-[0.35] saturate-[1.2]"
        />
        {/* Thermal overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-screen"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,100,0,0.25) 0%, transparent 70%)",
          }}
        />
        {/* HUD lines */}
        <div
          className={`absolute inset-x-0 h-px bg-[#FF4500]/60 transition-all duration-700 ${hovered ? "top-1/2" : "top-0 opacity-0"}`}
        />
        {item.badge && (
          <div className="absolute top-3 left-3 z-10">
            <Badge type={item.badge} />
          </div>
        )}
        {/* Scan effect */}
        <div
          className={`absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-[#FF4500]/10 to-transparent transition-opacity duration-300 ${hovered ? "opacity-100" : "opacity-0"}`}
          style={{
            animation: hovered ? "scanDown 1.5s linear infinite" : "none",
          }}
        />
      </div>

      {/* Body */}
      <div className="p-5 relative">
        {/* Data label */}
        <div className="text-[9px] text-[#FF4500]/50 tracking-[0.3em] font-mono mb-2 uppercase">
          SEAR_ITEM_{String(index + 1).padStart(3, "0")}
        </div>
        <h3 className="font-['Barlow_Condensed',sans-serif] text-xl font-black tracking-wider text-white uppercase mb-1.5 group-hover:text-[#FF4500] transition-colors duration-300">
          {item.name}
        </h3>
        <p className="text-xs text-white/40 leading-relaxed mb-4 font-['DM_Sans',sans-serif]">
          {item.desc}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[#FF4500] text-sm font-bold tracking-wider">
            {item.price}
          </span>
          <button className="text-[9px] tracking-[0.2em] font-mono border border-[#FF4500]/40 px-3 py-1.5 text-[#FF4500]/70 hover:bg-[#FF4500] hover:text-black hover:border-[#FF4500] transition-all duration-200 uppercase">
            ORDER
          </button>
        </div>
      </div>
    </div>
  );
}

function ReviewCard({ review, index }: { review: Review; index: number }) {
  return (
    <div
      className="relative border border-white/5 bg-[#0c0c0c] p-6 hover:border-[#FF4500]/30 transition-all duration-400 group"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#FF4500]/50" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#FF4500]/50" />
      <div className="font-['Barlow_Condensed',sans-serif] text-6xl text-[#FF4500]/10 leading-none mb-3 font-black">
        "
      </div>
      <div className="text-[#FF4500] text-sm tracking-widest mb-3">
        {"★★★★★"}
      </div>
      <p className="text-white/50 text-sm leading-relaxed italic font-['DM_Sans',sans-serif] mb-5">
        {review.text}
      </p>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-sm border border-[#FF4500]/40 flex items-center justify-center font-['Barlow_Condensed',sans-serif] font-black text-[#FF4500] bg-[#FF4500]/5">
          {review.initial}
        </div>
        <div>
          <div className="text-white text-xs font-semibold font-['DM_Sans',sans-serif]">
            {review.name}
          </div>
          <div className="text-white/30 text-[10px] font-mono tracking-wider">
            {review.date}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Reservation Modal ────────────────────────────────────────────────────────
function ReservationModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    guests: "",
    date: "",
    time: "",
    requests: "",
  });
  const [sent, setSent] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.guests || !form.date || !form.time) return;
    const dateObj = new Date(form.date);
    const dateFormatted = dateObj.toLocaleDateString("ar-IQ", {
      weekday: "long", year: "numeric", month: "long", day: "numeric",
    });
    const msg =
      `🔥 *حجز جديد - SEAR BBQ*\n\n` +
      `👤 *الاسم:* ${form.name}\n` +
      `📞 *رقم التواصل:* ${form.phone}\n` +
      `👥 *عدد الأشخاص:* ${form.guests}\n` +
      `📅 *التاريخ:* ${dateFormatted}\n` +
      `🕐 *الوقت:* ${form.time}\n` +
      (form.requests ? `📝 *ملاحظات:* ${form.requests}\n` : "") +
      `\n_تم الإرسال من الموقع الإلكتروني_`;
    window.open(`https://wa.me/9647890666030?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  };

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/90 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-lg bg-[#0a0a0a] border border-[#FF4500]/30 p-8 shadow-[0_0_80px_rgba(255,69,0,0.15)]">
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#FF4500]" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#FF4500]" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#FF4500]" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#FF4500]" />

        {!sent ? (
          <>
            <div className="text-[10px] font-mono text-[#FF4500]/60 tracking-[0.3em] mb-1">
              SEAR_RESERVE.EXE
            </div>
            <h2 className="font-['Barlow_Condensed',sans-serif] text-4xl font-black tracking-wider text-white uppercase mb-1">
              Book A Table
            </h2>
            <p className="text-white/30 text-xs font-mono mb-7 tracking-wider">
              // Confirmation via WhatsApp within 2 hours
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] font-mono tracking-[0.25em] text-[#FF4500]/70 mb-1.5 uppercase">Full Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-white/[0.03] border border-white/10 text-white text-sm px-3 py-2.5 font-['DM_Sans',sans-serif] focus:outline-none focus:border-[#FF4500]/60 transition-colors placeholder:text-white/20"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-mono tracking-[0.25em] text-[#FF4500]/70 mb-1.5 uppercase">Phone *</label>
                  <input
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-white/[0.03] border border-white/10 text-white text-sm px-3 py-2.5 font-['DM_Sans',sans-serif] focus:outline-none focus:border-[#FF4500]/60 transition-colors placeholder:text-white/20"
                    placeholder="+964 ..."
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-[9px] font-mono tracking-[0.25em] text-[#FF4500]/70 mb-1.5 uppercase">Guests *</label>
                  <select
                    required
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full bg-[#0f0f0f] border border-white/10 text-white text-sm px-3 py-2.5 font-['DM_Sans',sans-serif] focus:outline-none focus:border-[#FF4500]/60 transition-colors"
                  >
                    <option value="">—</option>
                    {["1","2","3","4","5","6","7–10","10+"].map((g) => (
                      <option key={g}>{g}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-mono tracking-[0.25em] text-[#FF4500]/70 mb-1.5 uppercase">Date *</label>
                  <input
                    required
                    type="date"
                    min={today}
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full bg-white/[0.03] border border-white/10 text-white text-sm px-3 py-2.5 font-['DM_Sans',sans-serif] focus:outline-none focus:border-[#FF4500]/60 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-mono tracking-[0.25em] text-[#FF4500]/70 mb-1.5 uppercase">Time *</label>
                  <select
                    required
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full bg-[#0f0f0f] border border-white/10 text-white text-sm px-3 py-2.5 font-['DM_Sans',sans-serif] focus:outline-none focus:border-[#FF4500]/60 transition-colors"
                  >
                    <option value="">—</option>
                    {["12:00 PM","1:00 PM","2:00 PM","6:00 PM","7:00 PM","8:00 PM","9:00 PM","10:00 PM"].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[9px] font-mono tracking-[0.25em] text-[#FF4500]/70 mb-1.5 uppercase">Special Requests</label>
                <textarea
                  rows={2}
                  value={form.requests}
                  onChange={(e) => setForm({ ...form, requests: e.target.value })}
                  className="w-full bg-white/[0.03] border border-white/10 text-white text-sm px-3 py-2.5 font-['DM_Sans',sans-serif] focus:outline-none focus:border-[#FF4500]/60 transition-colors resize-none placeholder:text-white/20"
                  placeholder="Celebrations, dietary needs…"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#FF4500] hover:bg-[#cc3700] text-black font-['Barlow_Condensed',sans-serif] font-black tracking-[0.3em] text-sm py-3.5 uppercase transition-all duration-200 hover:shadow-[0_0_30px_rgba(255,69,0,0.4)] mt-2"
              >
                Confirm via WhatsApp →
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">🔥</div>
            <h3 className="font-['Barlow_Condensed',sans-serif] text-3xl font-black text-[#FF4500] tracking-wider uppercase mb-2">
              Reservation Sent!
            </h3>
            <p className="text-white/40 text-sm font-['DM_Sans',sans-serif] leading-relaxed">
              WhatsApp is opening with your details. We'll confirm within 2 hours.
            </p>
            <button
              onClick={onClose}
              className="mt-6 border border-[#FF4500]/50 text-[#FF4500] font-mono text-xs tracking-[0.2em] px-6 py-2.5 hover:bg-[#FF4500]/10 transition-colors"
            >
              CLOSE
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function SearBBQPage() {
  const [scrollY, setScrollY] = useState(0);
  const [showReservation, setShowReservation] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [menuVisible, setMenuVisible] = useState(false);
  const [time, setTime] = useState("");
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const navLinks = [
    { id: "about", label: "About" },
    { id: "menu", label: "Menu" },
    { id: "reviews", label: "Reviews" },
    { id: "location", label: "Location" },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuVisible(false);
    setActiveSection(id);
  };

  const navScrolled = scrollY > 60;

  return (
    <>
      {/* Global fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;700;800;900&family=DM+Sans:wght@300;400;500&family=Share+Tech+Mono&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #080808; color: #fff; overflow-x: hidden; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #080808; }
        ::-webkit-scrollbar-thumb { background: #FF4500; }

        @keyframes scanDown {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(800%); }
        }
        @keyframes pulse-orange {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes flicker {
          0%, 95%, 100% { opacity: 1; }
          96% { opacity: 0.4; }
          97% { opacity: 0.9; }
          98% { opacity: 0.3; }
        }
        @keyframes hud-scan {
          0% { transform: translateY(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
        @keyframes float-up {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes draw-line {
          from { width: 0; }
          to { width: 100%; }
        }
        @keyframes glow-pulse {
          0%, 100% { box-shadow: 0 0 20px rgba(255,69,0,0.2); }
          50% { box-shadow: 0 0 50px rgba(255,69,0,0.5); }
        }
        @keyframes rotate-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .font-barlow { font-family: 'Barlow Condensed', sans-serif; }
        .font-dm { font-family: 'DM Sans', sans-serif; }
        .font-mono-custom { font-family: 'Share Tech Mono', monospace; }

        .hero-title-char {
          display: inline-block;
          animation: float-up 0.8s ease both;
        }
        .fire-line {
          animation: draw-line 1.5s 0.5s ease both;
          width: 0;
        }
        .glow-btn { animation: glow-pulse 3s ease-in-out infinite; }
        .flicker { animation: flicker 8s ease-in-out infinite; }
        .hud-scan-line {
          animation: hud-scan 6s linear infinite;
        }
      `}</style>

      <ScanlineOverlay />
      <NoiseTexture />

      {/* ── Navbar ──────────────────────────────────────────────────────── */}
      <nav
        className={`fixed top-0 inset-x-0 z-[1000] flex items-center justify-between px-6 md:px-12 h-16 transition-all duration-400 ${
          navScrolled
            ? "bg-[#080808]/95 backdrop-blur-md border-b border-[#FF4500]/15"
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo("hero")}
          className="font-barlow text-2xl font-black tracking-[0.15em] text-white flicker"
        >
          SEAR <span className="text-[#FF4500]">BBQ</span>
        </button>

        {/* Center links — desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => scrollTo(l.id)}
                className={`font-mono-custom text-[10px] tracking-[0.3em] uppercase transition-colors duration-200 relative group ${
                  activeSection === l.id ? "text-[#FF4500]" : "text-white/50 hover:text-white"
                }`}
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px bg-[#FF4500] w-0 group-hover:w-full transition-all duration-300" />
              </button>
            </li>
          ))}
        </ul>

        {/* Right — live time + CTA */}
        <div className="flex items-center gap-4">
          <span className="hidden md:block font-mono-custom text-[10px] text-[#FF4500]/50 tracking-wider">
            BGD {time}
          </span>
          <button
            onClick={() => setShowReservation(true)}
            className="font-barlow font-black tracking-[0.2em] text-xs uppercase bg-[#FF4500] hover:bg-[#cc3700] text-black px-5 py-2 transition-all duration-200 hover:shadow-[0_0_20px_rgba(255,69,0,0.4)]"
          >
            Reserve
          </button>
          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white/70 hover:text-white"
            onClick={() => setMenuVisible(!menuVisible)}
          >
            <div className="space-y-1.5">
              <span className={`block h-px w-6 bg-current transition-all ${menuVisible ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-px w-4 bg-current transition-all ${menuVisible ? "opacity-0" : ""}`} />
              <span className={`block h-px w-6 bg-current transition-all ${menuVisible ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuVisible && (
        <div className="fixed inset-0 z-[999] bg-[#080808]/98 backdrop-blur flex flex-col items-center justify-center gap-8">
          {navLinks.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="font-barlow text-4xl font-black tracking-[0.1em] text-white/70 hover:text-[#FF4500] uppercase transition-colors"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => { setShowReservation(true); setMenuVisible(false); }}
            className="font-barlow font-black tracking-[0.2em] text-sm uppercase bg-[#FF4500] text-black px-8 py-3 mt-4"
          >
            Reserve a Table
          </button>
        </div>
      )}

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section
        id="hero"
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* BG image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1558030006-450675393462?w=1800&q=80')",
            filter: "brightness(0.2) saturate(1.4)",
            transform: `scale(1.08) translateY(${scrollY * 0.25}px)`,
          }}
        />

        {/* HUD scan line */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#FF4500]/30 to-transparent hud-scan-line"
          />
        </div>

        {/* Grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,69,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,69,0,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        {/* Radial glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vh] rounded-full"
            style={{
              background:
                "radial-gradient(ellipse, rgba(255,69,0,0.12) 0%, transparent 70%)",
            }}
          />
        </div>

        {/* Corner HUD decorations */}
        <div className="absolute top-20 left-6 md:left-12 pointer-events-none">
          <div className="w-12 h-12 border-t border-l border-[#FF4500]/40" />
          <div className="mt-2 font-mono-custom text-[8px] text-[#FF4500]/40 tracking-[0.2em]">
            33.2984°N
          </div>
          <div className="font-mono-custom text-[8px] text-[#FF4500]/40 tracking-[0.2em]">
            44.3406°E
          </div>
        </div>
        <div className="absolute top-20 right-6 md:right-12 pointer-events-none text-right">
          <div className="w-12 h-12 border-t border-r border-[#FF4500]/40 ml-auto" />
          <div className="mt-2 font-mono-custom text-[8px] text-[#FF4500]/40 tracking-[0.2em]">
            BAGHDAD_IQ
          </div>
          <div className="font-mono-custom text-[8px] text-[#FF4500]/40 tracking-[0.2em]">
            EST. 2024
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 text-center px-6">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-3 mb-8"
            style={{ animation: "float-up 0.8s 0.2s ease both", opacity: 0 }}
          >
            <span className="h-px w-8 bg-[#FF4500]/60" />
            <span className="font-mono-custom text-[9px] text-[#FF4500] tracking-[0.4em] uppercase">
              Baghdad's Premier BBQ Experience
            </span>
            <span className="h-px w-8 bg-[#FF4500]/60" />
          </div>

          {/* Title */}
          <h1 className="font-barlow font-black uppercase leading-none tracking-tight">
            <div
              className="text-white"
              style={{
                fontSize: "clamp(5rem, 18vw, 16rem)",
                textShadow: "0 0 80px rgba(255,69,0,0.2)",
                animation: "float-up 0.9s 0.3s ease both",
                opacity: 0,
              }}
            >
              <GlitchText text="SEAR" />
            </div>
            <div
              className="text-[#FF4500] relative"
              style={{
                fontSize: "clamp(2rem, 8vw, 6rem)",
                letterSpacing: "0.5em",
                textShadow: "0 0 40px rgba(255,69,0,0.5)",
                animation: "float-up 0.9s 0.45s ease both",
                opacity: 0,
              }}
            >
              BBQ
              {/* Animated underline */}
              <span
                className="fire-line absolute bottom-0 left-0 h-px bg-gradient-to-r from-[#FF4500] via-[#FF8C00] to-transparent"
                style={{ animation: "draw-line 1.5s 1s ease both", opacity: 0.7 }}
              />
            </div>
          </h1>

          {/* Subtitle */}
          <p
            className="font-dm text-white/40 mt-6 max-w-md mx-auto leading-relaxed text-sm md:text-base"
            style={{ animation: "float-up 0.9s 0.65s ease both", opacity: 0 }}
          >
            Where fire meets flavor. Premium cuts. Slow smoke. Crafted for
            those who demand the finest.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-4 justify-center mt-10"
            style={{ animation: "float-up 0.9s 0.8s ease both", opacity: 0 }}
          >
            <button
              onClick={() => setShowReservation(true)}
              className="glow-btn font-barlow font-black tracking-[0.25em] text-sm uppercase bg-[#FF4500] text-black px-8 py-3.5 hover:bg-[#cc3700] transition-all duration-200"
            >
              Reserve a Table
            </button>
            <button
              onClick={() => scrollTo("menu")}
              className="font-barlow font-black tracking-[0.25em] text-sm uppercase border border-white/20 text-white/70 px-8 py-3.5 hover:border-[#FF4500]/60 hover:text-white transition-all duration-200"
            >
              View Menu
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ animation: "float-up 1s 1.2s ease both", opacity: 0 }}
        >
          <span className="font-mono-custom text-[8px] text-white/25 tracking-[0.4em] uppercase">
            Scroll
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-[#FF4500]/60 to-transparent" />
        </div>
      </section>

      {/* ── STATS BAR ──────────────────────────────────────────────────── */}
      <div className="border-y border-[#FF4500]/15 bg-[#0a0a0a] grid grid-cols-2 md:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={`py-6 text-center ${i < 3 ? "border-r border-white/5" : ""}`}
          >
            <div className="font-barlow font-black text-4xl text-[#FF4500] tracking-wide">
              {s.num}
            </div>
            <div className="font-mono-custom text-[9px] text-white/30 tracking-[0.25em] uppercase mt-1">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* ── ABOUT ──────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80"
                alt="SEAR BBQ interior"
                className="w-full aspect-[4/5] object-cover brightness-[0.65] saturate-[1.1]"
              />
              {/* Corner accents */}
              <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-[#FF4500]/70" />
              <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-[#FF4500]/70" />
              <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-[#FF4500]/30" />
              <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-[#FF4500]/30" />
              {/* HUD label */}
              <div className="absolute bottom-5 left-5 font-mono-custom text-[8px] text-[#FF4500]/60 tracking-[0.2em]">
                SEAR_INTERIOR.CAM_01
              </div>
            </div>
            {/* Accent box */}
            <div className="absolute -bottom-5 -right-5 w-32 h-32 border border-[#FF4500]/20 -z-10" />
          </div>

          {/* Text side */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-[#FF4500]" />
              <span className="font-mono-custom text-[9px] text-[#FF4500] tracking-[0.35em] uppercase">
                About SEAR BBQ
              </span>
            </div>
            <h2 className="font-barlow font-black text-5xl md:text-7xl uppercase leading-none tracking-wide text-white mb-6">
              The Art of{" "}
              <span className="text-[#FF4500]">Fire</span>
              <br />& Smoke
            </h2>
            <p className="font-dm text-white/45 text-sm leading-[1.9] mb-4">
              SEAR BBQ was born from a single obsession: the perfect piece of
              meat, cooked over real fire. What started as late-night
              experiments with different woods, temperatures, and cuts has
              evolved into Baghdad's most talked-about dining experience.
            </p>
            <p className="font-dm text-white/45 text-sm leading-[1.9] mb-8">
              Every cut is sourced with intention, aged in-house, and cooked
              over live fire by masters of the craft.{" "}
              <span className="text-white/70 font-medium">
                Nothing is rushed. Nothing is compromised.
              </span>
            </p>
            {/* Philosophy pillars */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { n: "01", t: "Source", d: "Trusted farms, verified quality" },
                { n: "02", t: "Fire", d: "Live charcoal & wood smoke" },
                { n: "03", t: "Time", d: "8–12 hours, no shortcuts" },
              ].map((p) => (
                <div key={p.n} className="border border-white/5 p-3 hover:border-[#FF4500]/30 transition-colors">
                  <div className="font-barlow text-3xl font-black text-[#FF4500]/20 mb-1">
                    {p.n}
                  </div>
                  <div className="font-barlow font-black text-sm tracking-wider text-white uppercase mb-1">
                    {p.t}
                  </div>
                  <div className="font-mono-custom text-[9px] text-white/30 leading-relaxed">
                    {p.d}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MENU ───────────────────────────────────────────────────────── */}
      <section id="menu" className="py-24 px-6 md:px-12 bg-[#080808]">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-[#FF4500]" />
                <span className="font-mono-custom text-[9px] text-[#FF4500] tracking-[0.35em] uppercase">
                  Most Ordered
                </span>
              </div>
              <h2 className="font-barlow font-black text-5xl md:text-7xl uppercase leading-none tracking-wide text-white">
                Signature{" "}
                <span className="text-[#FF4500]">Dishes</span>
              </h2>
            </div>
            <button
              onClick={() => setShowReservation(true)}
              className="font-mono-custom text-[10px] tracking-[0.25em] border border-[#FF4500]/30 text-[#FF4500]/70 px-5 py-2.5 hover:bg-[#FF4500]/10 transition-colors whitespace-nowrap uppercase"
            >
              View Full Menu →
            </button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURED.map((item, i) => (
              <MenuCard key={item.name} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY SEAR ──────────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 border-y border-[#FF4500]/10 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#FF4500]/50" />
              <span className="font-mono-custom text-[9px] text-[#FF4500] tracking-[0.35em] uppercase">
                Why Choose Us
              </span>
              <span className="h-px w-8 bg-[#FF4500]/50" />
            </div>
            <h2 className="font-barlow font-black text-5xl md:text-7xl uppercase leading-none tracking-wide text-white">
              The SEAR <span className="text-[#FF4500]">Difference</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: "🥩", title: "Premium Cuts", desc: "Only the finest grades, aged and prepared in-house for maximum flavor and tenderness." },
              { icon: "🌿", title: "Fresh Daily", desc: "Every sauce made from scratch each morning. Local herbs, zero shortcuts." },
              { icon: "🔥", title: "Live Fire", desc: "Our proprietary fire method blends direct searing with low-and-slow smoking for unrepeatable depth." },
              { icon: "🍷", title: "Full Experience", desc: "Handcrafted interiors. Attentive service. Every detail designed to make your visit unforgettable." },
            ].map((c, i) => (
              <div
                key={c.title}
                className="group relative border border-white/5 bg-[#0c0c0c] p-6 hover:border-[#FF4500]/30 transition-all duration-400 overflow-hidden"
              >
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FF4500]/0 to-transparent group-hover:via-[#FF4500]/60 transition-all duration-500" />
                <div className="text-3xl mb-4">{c.icon}</div>
                <h3 className="font-barlow font-black text-lg tracking-wider text-white uppercase mb-2 group-hover:text-[#FF4500] transition-colors">
                  {c.title}
                </h3>
                <p className="font-dm text-white/35 text-xs leading-relaxed">{c.desc}</p>
                <div className="absolute top-3 right-3 font-mono-custom text-[8px] text-[#FF4500]/20 tracking-wider">
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ───────────────────────────────────────────────────── */}
      <section id="reviews" className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#FF4500]" />
            <span className="font-mono-custom text-[9px] text-[#FF4500] tracking-[0.35em] uppercase">
              Guest Reviews
            </span>
          </div>
          <h2 className="font-barlow font-black text-5xl md:text-7xl uppercase leading-none tracking-wide text-white mb-14">
            What Guests <span className="text-[#FF4500]">Say</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {REVIEWS.map((r, i) => (
              <ReviewCard key={r.name} review={r} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── LOCATION ──────────────────────────────────────────────────── */}
      <section id="location" className="py-24 px-6 md:px-12 bg-[#0a0a0a] border-t border-[#FF4500]/10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#FF4500]" />
              <span className="font-mono-custom text-[9px] text-[#FF4500] tracking-[0.35em] uppercase">
                Find Us
              </span>
            </div>
            <h2 className="font-barlow font-black text-5xl md:text-6xl uppercase leading-none tracking-wide text-white mb-10">
              Come <span className="text-[#FF4500]">Hungry</span>
            </h2>

            <div className="space-y-6">
              {[
                {
                  label: "ADDRESS",
                  value: "بغداد - اليرموك - أربع شوارع\nمقابل جامعة الحكمة",
                },
                {
                  label: "PHONE & WHATSAPP",
                  value: "+964 789 066 6030",
                },
                {
                  label: "HOURS",
                  value: "Mon–Thu  12:00 PM – 12:00 AM\nFri–Sat   12:00 PM – 1:00 AM\nSunday   12:00 PM – 11:00 PM",
                },
              ].map((item) => (
                <div key={item.label} className="border-b border-white/5 pb-6">
                  <div className="font-mono-custom text-[9px] text-[#FF4500]/60 tracking-[0.3em] mb-2 uppercase">
                    {item.label}
                  </div>
                  <p className="font-dm text-white/70 text-sm leading-relaxed whitespace-pre-line">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-8">
              <a
                href="https://www.google.com/maps/place/SEAR+bbq/@33.2984838,44.3406145,17z"
                target="_blank"
                rel="noopener noreferrer"
                className="font-barlow font-black tracking-[0.2em] text-xs uppercase bg-[#FF4500] text-black px-6 py-3 hover:bg-[#cc3700] transition-colors"
              >
                Open in Maps
              </a>
              <a
                href="https://www.google.com/maps/dir//SEAR+bbq,+Baghdad"
                target="_blank"
                rel="noopener noreferrer"
                className="font-barlow font-black tracking-[0.2em] text-xs uppercase border border-[#FF4500]/40 text-[#FF4500] px-6 py-3 hover:bg-[#FF4500]/10 transition-colors"
              >
                Get Directions
              </a>
              <a
                href="https://wa.me/9647890666030"
                target="_blank"
                rel="noopener noreferrer"
                className="font-barlow font-black tracking-[0.2em] text-xs uppercase border border-white/10 text-white/50 px-6 py-3 hover:border-white/30 hover:text-white transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="relative">
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#FF4500]/60 z-10" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#FF4500]/60 z-10" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#FF4500]/30 z-10" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#FF4500]/30 z-10" />
            <div className="overflow-hidden border border-[#FF4500]/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3337.12!2d44.3406145!3d33.2984838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15577fe6fdc8c55f%3A0xccd67972de8214f9!2sSEAR%20bbq!5e0!3m2!1sen!2s!4v1716000000000"
                width="100%"
                height="420"
                style={{
                  border: "none",
                  filter: "invert(0.9) hue-rotate(180deg) brightness(0.8) saturate(0.8)",
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            {/* Map HUD overlay */}
            <div className="absolute bottom-4 left-4 bg-[#080808]/90 border border-[#FF4500]/30 px-3 py-2 backdrop-blur-sm">
              <div className="font-barlow font-black text-sm text-[#FF4500] tracking-wider uppercase">
                SEAR BBQ
              </div>
              <div className="font-mono-custom text-[8px] text-white/40 tracking-wider mt-0.5">
                بغداد - اليرموك - مقابل جامعة الحكمة
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ────────────────────────────────────────────────── */}
      <section className="relative py-28 px-6 md:px-12 overflow-hidden text-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1544025162-d76694265947?w=1800&q=80')",
            filter: "brightness(0.15) saturate(1.3)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]" />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,69,0,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,69,0,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-12 bg-[#FF4500]/50" />
            <span className="font-mono-custom text-[9px] text-[#FF4500] tracking-[0.4em] uppercase">
              Ready to Dine?
            </span>
            <span className="h-px w-12 bg-[#FF4500]/50" />
          </div>
          <h2 className="font-barlow font-black text-5xl md:text-8xl uppercase leading-none tracking-wide text-white mb-3">
            Reserve Your
          </h2>
          <h2 className="font-barlow font-black text-5xl md:text-8xl uppercase leading-none tracking-wide text-[#FF4500] mb-6">
            Table Tonight
          </h2>
          <p className="font-dm text-white/35 text-sm max-w-sm mx-auto mb-10">
            A fire-cooked feast awaits. Secure your spot at Baghdad's most
            coveted BBQ table.
          </p>
          <button
            onClick={() => setShowReservation(true)}
            className="glow-btn font-barlow font-black tracking-[0.3em] text-sm uppercase bg-[#FF4500] text-black px-10 py-4 hover:bg-[#cc3700] transition-all duration-200"
          >
            Book Now
          </button>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────── */}
      <footer className="bg-[#050505] border-t border-[#FF4500]/10 pt-16 pb-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="font-barlow text-3xl font-black tracking-[0.15em] text-white mb-3 flicker">
              SEAR <span className="text-[#FF4500]">BBQ</span>
            </div>
            <p className="font-dm text-white/30 text-xs leading-relaxed max-w-xs mb-5">
              Baghdad's premium BBQ dining experience. Where fire meets flavor,
              and every cut tells a story.
            </p>
            <div className="flex gap-4">
              {[
                { label: "Instagram", href: "https://instagram.com/searbbq" },
                { label: "WhatsApp", href: "https://wa.me/9647890666030" },
                { label: "Facebook", href: "#" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-custom text-[9px] text-white/25 tracking-[0.2em] hover:text-[#FF4500] transition-colors uppercase"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <div className="font-mono-custom text-[9px] text-[#FF4500]/60 tracking-[0.3em] uppercase mb-4">
              Navigate
            </div>
            <ul className="space-y-2.5">
              {["About", "Menu", "Reviews", "Location"].map((l) => (
                <li key={l}>
                  <button
                    onClick={() => scrollTo(l.toLowerCase())}
                    className="font-dm text-xs text-white/30 hover:text-white transition-colors"
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="font-mono-custom text-[9px] text-[#FF4500]/60 tracking-[0.3em] uppercase mb-4">
              Contact
            </div>
            <ul className="space-y-2.5">
              {[
                "بغداد - اليرموك",
                "مقابل جامعة الحكمة",
                "+964 789 066 6030",
                "hello@searbbq.iq",
              ].map((t) => (
                <li key={t} className="font-dm text-xs text-white/30">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span className="font-mono-custom text-[9px] text-white/20 tracking-[0.2em]">
            © 2025 SEAR BBQ — ALL RIGHTS RESERVED
          </span>
          <span className="font-mono-custom text-[9px] text-white/20 tracking-[0.2em]">
            MADE WITH <span className="text-[#FF4500]">🔥</span> IN BAGHDAD
          </span>
        </div>
      </footer>

      {/* ── FLOATING BUTTONS ──────────────────────────────────────────── */}
      <div className="fixed bottom-6 right-6 z-[900] flex flex-col gap-3 items-end">
        <a
          href="https://wa.me/9647890666030"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white font-barlow font-black tracking-[0.15em] text-[11px] uppercase px-4 py-2.5 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.3)] hover:shadow-[0_8px_30px_rgba(37,211,102,0.4)] transition-all duration-200"
        >
          <span>💬</span>
          <span className="hidden sm:inline">WhatsApp Order</span>
        </a>
        <button
          onClick={() => setShowReservation(true)}
          className="flex items-center gap-2 bg-[#FF4500] hover:bg-[#cc3700] text-black font-barlow font-black tracking-[0.15em] text-[11px] uppercase px-4 py-2.5 shadow-[0_4px_20px_rgba(255,69,0,0.3)] hover:shadow-[0_8px_30px_rgba(255,69,0,0.4)] transition-all duration-200"
        >
          <span>🍽️</span>
          <span className="hidden sm:inline">Order Now</span>
        </button>
      </div>

      {/* ── RESERVATION MODAL ─────────────────────────────────────────── */}
      {showReservation && (
        <ReservationModal onClose={() => setShowReservation(false)} />
      )}
    </>
  );
}