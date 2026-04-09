import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Star, Check, TrendingUp, Users, Target, Zap,
  BarChart3, Globe, Video, Megaphone, Search, Share2, FileText,
  PenTool, Layers, ChevronRight
} from "lucide-react";
import { Helmet } from "react-helmet-async";
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollingTicker from "@/components/ScrollingTicker";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";

/* ─── DATA ─────────────────────────────────────────────────────────────────── */
const trafficData = [
  { month: "Jan", organic: 12000, paid: 8000, social: 5000 },
  { month: "Feb", organic: 15000, paid: 8500, social: 6200 },
  { month: "Mar", organic: 19000, paid: 9000, social: 7800 },
  { month: "Apr", organic: 22000, paid: 9200, social: 9100 },
  { month: "May", organic: 28000, paid: 10000, social: 11000 },
  { month: "Jun", organic: 34000, paid: 11000, social: 13000 },
  { month: "Jul", organic: 41000, paid: 11500, social: 14500 },
  { month: "Aug", organic: 49000, paid: 12000, social: 16000 },
  { month: "Sep", organic: 56000, paid: 12500, social: 17200 },
  { month: "Oct", organic: 63000, paid: 13000, social: 19000 },
  { month: "Nov", organic: 71000, paid: 13500, social: 21000 },
  { month: "Dec", organic: 82000, paid: 14000, social: 24000 },
];

const channelData = [
  { channel: "SEO", roi: 340 },
  { channel: "Social", roi: 180 },
  { channel: "Email", roi: 420 },
  { channel: "PPC", roi: 220 },
  { channel: "Content", roi: 290 },
];

const services = [
  { num: "01", icon: Target, title: "Brand Strategy", desc: "Define your market position and brand voice with a strategy built for sustainable growth." },
  { num: "02", icon: Video, title: "Video Production", desc: "Cinematic commercial video content from concept to final cut." },
  { num: "03", icon: BarChart3, title: "PPC Advertising", desc: "Data-driven paid campaigns with hyper-targeted audiences and measurable ROI." },
  { num: "04", icon: TrendingUp, title: "Analytics & Reporting", desc: "Deep behavioral insights that reveal the real levers of your business growth." },
  { num: "05", icon: Search, title: "SEO Marketing", desc: "Rank higher, attract organic traffic at scale, and own your search real estate." },
  { num: "06", icon: Share2, title: "Social Media", desc: "Build engaged communities that convert to loyal brand advocates." },
  { num: "07", icon: FileText, title: "Content Marketing", desc: "Strategic content that educates, nurtures, and converts across the funnel." },
  { num: "08", icon: Mail, title: "Email Marketing", desc: "Personalized drip sequences and broadcasts that land and perform." },
  { num: "09", icon: Globe, title: "Web Design", desc: "Beautiful, conversion-optimized websites built for speed and scale." },
  { num: "10", icon: Megaphone, title: "Influencer Marketing", desc: "Partner with trusted creators who speak directly to your audience." },
  { num: "11", icon: PenTool, title: "Creative Design", desc: "Visual identities, brand kits, and creative assets that endure." },
  { num: "12", icon: Layers, title: "E-Commerce Growth", desc: "Scale your online store with proven performance marketing systems." },
];

const caseStudies = [
  { title: "Aura Skincare", category: "Branding", image: "/images/case-study-1.png", year: "2025", metric: "+340% traffic", color: "#c6f135" },
  { title: "FinTech Pro App", category: "Design & Dev", image: "/images/case-study-2.png", year: "2024", metric: "+180% revenue", color: "#a78bfa" },
  { title: "Nexus Corp Identity", category: "Brand Identity", image: "/images/case-study-3.png", year: "2024", metric: "+220% ROI", color: "#60a5fa" },
  { title: "TechFlow Campaign", category: "PPC & SEO", image: "/images/blog-1.png", year: "2025", metric: "3.2M reach", color: "#f472b6" },
  { title: "Retail Digital Shift", category: "E-Commerce", image: "/images/blog-2.png", year: "2024", metric: "+290% sales", color: "#fb923c" },
];

const testimonials = [
  { quote: "Agntix transformed our online presence. Organic traffic up 340% in 6 months. Genuinely unmatched.", name: "Sarah Mitchell", company: "TechFlow Inc", initial: "S", color: "bg-purple-500" },
  { quote: "Real conversions, not vanity metrics. Revenue up 180% year over year. Worth every penny.", name: "James Chen", company: "Nexus Retail", initial: "J", color: "bg-blue-500" },
  { quote: "Professional, creative, and truly data-driven. Best digital marketing investment we've ever made.", name: "Priya Sharma", company: "FinanceFirst", initial: "P", color: "bg-orange-500" },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$999",
    period: "/month",
    desc: "Perfect for startups and small businesses ready to grow.",
    features: [
      "SEO Audit + On-Page Optimization",
      "Social Media Management (2 platforms)",
      "Monthly Analytics Report",
      "Email Marketing (up to 5k subscribers)",
      "Content Calendar (8 posts/month)",
      "Dedicated Account Manager",
    ],
    notIncluded: ["PPC Campaign Management", "Video Production", "Custom Brand Strategy"],
    cta: "Start Growing",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$2,499",
    period: "/month",
    desc: "For scaling businesses that need a full-stack digital strategy.",
    features: [
      "Everything in Starter",
      "PPC Campaign Management",
      "Advanced SEO + Link Building",
      "Social Media Management (5 platforms)",
      "Weekly Performance Reports",
      "Email Automation Sequences",
      "Content Production (20 posts/month)",
      "Conversion Rate Optimization",
    ],
    notIncluded: ["Custom Video Production"],
    cta: "Scale Your Brand",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "Tailored for large brands with complex multi-channel needs.",
    features: [
      "Everything in Growth",
      "Custom Brand Strategy",
      "Cinematic Video Production",
      "Influencer Marketing Campaigns",
      "Dedicated Creative Team",
      "Real-time Dashboard Access",
      "Priority 24/7 Support",
      "Quarterly Strategy Sessions",
    ],
    notIncluded: [],
    cta: "Contact Sales",
    highlighted: false,
  },
];

/* ─── CONTACT FORM SCHEMA ───────────────────────────────────────────────────── */
const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Invalid email address." }),
  company: z.string().min(2, { message: "Company name is required." }),
  service: z.string().min(1, { message: "Please select a service." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

/* ─── COUNT-UP COMPONENT ────────────────────────────────────────────────────── */
function CountUp({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, []);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <div ref={ref} className="flex flex-col items-center gap-3 py-10 md:py-0">
      <div className="text-6xl md:text-8xl font-display font-black text-white tracking-tighter">
        {count}<span className="text-[#c6f135]">{suffix}</span>
      </div>
      <div className="text-gray-500 text-xs tracking-[0.25em] uppercase font-medium">{label}</div>
    </div>
  );
}

/* ─── 3D TILT CARD ──────────────────────────────────────────────────────────── */
function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotX = useSpring(useTransform(y, [-60, 60], [12, -12]), { damping: 20, stiffness: 300 });
  const rotY = useSpring(useTransform(x, [-60, 60], [-12, 12]), { damping: 20, stiffness: 300 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left - r.width / 2);
    y.set(e.clientY - r.top - r.height / 2);
  }
  function onLeave() { x.set(0); y.set(0); }

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
      className={`cursor-pointer ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ─── CUSTOM TOOLTIP FOR CHARTS ─────────────────────────────────────────────── */
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-sm shadow-xl">
      <p className="text-gray-400 mb-2 font-medium">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }} className="font-bold">
          {p.name}: {typeof p.value === "number" ? p.value.toLocaleString() : p.value}
        </p>
      ))}
    </div>
  );
}

/* ─── LOGO ROW (extracted so hooks are not called inside .map) ──────────────── */
function LogoRow({ brands, dir, opacity }: { brands: string[]; dir: number; opacity: number }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: rowRef, offset: ["start end", "end start"] });
  const rowX = useTransform(scrollYProgress, [0, 1], dir === -1 ? [0, -180] : [0, 180]);
  return (
    <div ref={rowRef} className="mb-4 overflow-hidden">
      <motion.div className="flex gap-14 items-center py-3 whitespace-nowrap" style={{ x: rowX, opacity }}>
        {[...brands, ...brands, ...brands].map((brand, j) => (
          <span key={j} className="text-white font-display font-black text-2xl md:text-3xl tracking-tighter">{brand}</span>
        ))}
      </motion.div>
    </div>
  );
}

/* ─── HERO WORD ANIMATION ───────────────────────────────────────────────────── */
const heroWords = ["We", "Build", "Brands", "That", "Move", "Markets."];

/* ─── WIREFRAME 3D RINGS ────────────────────────────────────────────────────── */
function WireframeRings() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden" aria-hidden="true">
      {[0, 30, 60, 90, 120, 150].map((deg, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-white/[0.04]"
          style={{
            width: `${300 + i * 120}px`,
            height: `${300 + i * 120}px`,
            rotateY: deg,
            transformStyle: "preserve-3d",
          }}
          animate={{ rotateY: deg + 360 }}
          transition={{ duration: 20 + i * 4, repeat: Infinity, ease: "linear" }}
        />
      ))}
      {/* Lime glow orb */}
      <div className="absolute w-[600px] h-[600px] rounded-full opacity-[0.07]"
        style={{ background: "radial-gradient(circle, #c6f135 0%, transparent 70%)" }} />
    </div>
  );
}

/* ─── HOME PAGE ─────────────────────────────────────────────────────────────── */
export default function Home() {
  const { scrollYProgress } = useScroll();
  const { toast } = useToast();

  /* Horizontal scroll-linked services */
  const hScrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: hsProgress } = useScroll({ target: hScrollRef, offset: ["start start", "end end"] });
  const hsX = useTransform(hsProgress, [0, 1], ["0%", "-72%"]);

  /* Parallax about section */
  const aboutRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: aboutProgress } = useScroll({ target: aboutRef, offset: ["start end", "end start"] });
  const aboutImgY = useTransform(aboutProgress, [0, 1], ["-8%", "8%"]);

  /* 3D scroll-reveal for featured work */
  const scaleProgress = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);

  const form = useForm<z.infer<typeof contactFormSchema>>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", company: "", service: "", message: "" },
  });

  function onSubmit() {
    toast({ title: "Message Sent!", description: "We'll get back to you within 24 hours." });
    form.reset();
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] } }),
  };

  return (
    <div className="min-h-[100dvh] w-full bg-[#080808] overflow-x-hidden">
      <Helmet>
        <title>Agntix — Award-Winning Digital Marketing Agency</title>
        <meta name="description" content="Agntix is a top-rated digital marketing agency specializing in SEO, social media, content, and email marketing. 98% client retention. 125+ projects completed." />
        <meta property="og:title" content="Agntix — Digital Marketing Agency" />
        <meta property="og:description" content="We build brands that move markets. Full-stack digital strategy for ambitious companies." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://agntix.com" />
      </Helmet>

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left"
        style={{ scaleX: scrollYProgress, background: "#c6f135" }}
      />

      <Navbar />

      <main>
        {/* ── 1. HERO ─────────────────────────────────────────────────────── */}
        <section className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden"
          style={{ perspective: "1200px" }}>

          <WireframeRings />

          {/* Background grid */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "64px 64px" }} />

          <motion.div
            className="relative z-10 text-center px-6 max-w-7xl mx-auto"
            style={{ scale: scaleProgress }}
          >
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 border border-white/10 rounded-full px-5 py-2 mb-12 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#c6f135] animate-pulse" />
              <span className="text-xs tracking-[0.25em] text-gray-400 uppercase font-medium">Best Marketing Agency</span>
            </motion.div>

            {/* Giant animated headline */}
            <h1 className="text-[clamp(3.5rem,10vw,9rem)] font-display font-black leading-[0.88] tracking-tighter text-white mb-10 overflow-hidden">
              {heroWords.map((word, i) => (
                <span key={word} className="inline-block overflow-hidden mr-[0.15em] last:mr-0">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.4 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {i === heroWords.length - 1
                      ? <span>{word.slice(0, -1)}<span className="text-[#c6f135]">.</span></span>
                      : word}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-14 leading-relaxed font-light"
            >
              Full-stack digital strategy for ambitious companies. We combine data, creativity, and technology to grow brands that matter.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
            >
              <button
                className="bg-[#c6f135] text-black px-8 py-4 rounded-full font-bold text-sm tracking-wide hover:bg-[#d4f84a] transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                data-testid="button-hero-cta"
              >
                Start a Project <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                className="border border-white/15 text-white px-8 py-4 rounded-full font-medium text-sm hover:border-[#c6f135]/50 hover:text-[#c6f135] transition-all flex items-center gap-2"
                data-testid="button-hero-secondary"
              >
                View Our Work <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.6 }}
              className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 border-t border-white/[0.06] pt-10"
            >
              {[
                { val: "98%", label: "Client Retention" },
                { val: "125+", label: "Projects Completed" },
                { val: "24", label: "Countries Served" },
                { val: "8+", label: "Years Experience" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-3xl font-display font-black text-white tracking-tight">{s.val}</div>
                  <div className="text-xs text-gray-500 tracking-widest uppercase mt-1">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <span className="text-[10px] text-gray-600 tracking-[0.3em] uppercase">Scroll</span>
            <motion.div
              className="w-[1px] h-12 bg-gradient-to-b from-transparent via-[#c6f135] to-transparent"
              animate={{ scaleY: [0, 1, 0], y: [0, 12, 24] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </section>

        {/* ── 2. TICKER ───────────────────────────────────────────────────── */}
        <section className="py-16 overflow-hidden border-y border-white/[0.04]">
          <ScrollingTicker
            items={["Digital Marketing", "Brand Strategy", "Video Production", "SEO & Growth", "Social Media", "PPC Advertising", "Email Campaigns", "Content Marketing"]}
            rotate="-rotate-2"
          />
        </section>

        {/* ── 3. STATS COUNT-UP ───────────────────────────────────────────── */}
        <section className="py-32 px-6 md:px-16 bg-[#080808]">
          <div className="max-w-6xl mx-auto">
            <motion.p
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp}
              className="text-center text-xs tracking-[0.3em] text-[#c6f135] uppercase font-bold mb-4"
            >
              By the numbers
            </motion.p>
            <motion.h2
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp} custom={1}
              className="text-center text-5xl md:text-7xl font-display font-black text-white tracking-tighter mb-24"
            >
              Results that speak.
            </motion.h2>
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-white/[0.06]">
              <CountUp end={98} suffix="%" label="Client Retention" />
              <CountUp end={125} suffix="+" label="Projects Completed" />
              <CountUp end={24} suffix="" label="Countries" />
              <CountUp end={8} suffix="+" label="Years Experience" />
            </div>
          </div>
        </section>

        {/* ── 4. CASE STUDIES – Horizontal drag scroll ────────────────────── */}
        <section className="py-32 bg-[#050505]">
          <div className="max-w-7xl mx-auto px-6 md:px-16 mb-16">
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="text-xs tracking-[0.3em] text-[#c6f135] uppercase font-bold mb-4">Portfolio</motion.p>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
                className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter leading-[0.9]">
                Our exclusive<br />Case studies
              </motion.h2>
              <motion.button initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}
                className="border border-white/15 text-white px-8 py-3 rounded-full text-sm font-medium hover:border-[#c6f135]/50 hover:text-[#c6f135] transition-all flex items-center gap-2 w-fit"
                data-testid="button-view-all-projects">
                View All Projects <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {/* Draggable horizontal track */}
          <div className="overflow-hidden">
            <motion.div
              drag="x"
              dragConstraints={{ left: -(caseStudies.length * 420 - 1100), right: 0 }}
              dragElastic={0.05}
              className="flex gap-6 pl-6 md:pl-16 cursor-grab active:cursor-grabbing select-none pb-4"
              whileTap={{ cursor: "grabbing" }}
            >
              {caseStudies.map((study, idx) => (
                <TiltCard key={idx} className="flex-shrink-0">
                  <motion.div
                    className="relative overflow-hidden rounded-2xl w-[360px] md:w-[420px] aspect-[3/4] border border-white/[0.06] group"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.7, delay: idx * 0.08 }}
                    data-testid={`card-casestudy-${idx}`}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <img
                      src={study.image} alt={study.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      draggable={false}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    <div className="absolute top-6 left-6 flex gap-2">
                      <span className="text-xs font-bold px-3 py-1.5 rounded-full border border-white/20 text-white backdrop-blur-sm bg-black/30">{study.category}</span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <div className="text-4xl font-display font-black mb-1" style={{ color: study.color }}>{study.metric}</div>
                      <h3 className="text-2xl font-display font-bold text-white">{study.title}</h3>
                      <p className="text-gray-500 text-sm mt-1">{study.year}</p>
                    </div>
                    <motion.div
                      className="absolute top-6 right-6 w-10 h-10 bg-[#c6f135] rounded-full flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ transform: "translateZ(40px)" }}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </motion.div>
                  </motion.div>
                </TiltCard>
              ))}
              {/* drag hint */}
              <div className="flex-shrink-0 w-16 flex items-center justify-center">
                <span className="text-gray-700 text-xs tracking-widest uppercase rotate-90">Drag</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── 5. CHARTS & GRAPHS ──────────────────────────────────────────── */}
        <section className="py-32 px-6 md:px-16 bg-[#080808]">
          <div className="max-w-7xl mx-auto">
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="text-xs tracking-[0.3em] text-[#c6f135] uppercase font-bold mb-4">Performance Data</motion.p>
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
              className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter mb-4">
              Numbers that<br />prove our work.
            </motion.h2>
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}
              className="text-gray-500 text-lg mb-20 max-w-xl">
              Real client data, real results. Transparency is at the core of everything we measure.
            </motion.p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Area Chart */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="bg-[#0e0e0e] border border-white/[0.06] rounded-2xl p-8"
              >
                <div className="mb-6">
                  <h3 className="text-xl font-display font-bold text-white mb-1">Organic Traffic Growth</h3>
                  <p className="text-gray-500 text-sm">12-month aggregate across client portfolio</p>
                </div>
                <ResponsiveContainer width="100%" height={260}>
                  <AreaChart data={trafficData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="organicGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#c6f135" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#c6f135" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="socialGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="1 6" stroke="rgba(255,255,255,0.04)" vertical={false} />
                    <XAxis dataKey="month" tick={{ fill: "#555", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#555", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="organic" name="Organic" stroke="#c6f135" strokeWidth={2} fill="url(#organicGrad)" dot={false} />
                    <Area type="monotone" dataKey="social" name="Social" stroke="#a78bfa" strokeWidth={1.5} fill="url(#socialGrad)" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
                <div className="flex items-center gap-6 mt-4">
                  <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#c6f135]" /><span className="text-gray-500 text-xs">Organic</span></div>
                  <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#a78bfa]" /><span className="text-gray-500 text-xs">Social</span></div>
                </div>
              </motion.div>

              {/* Bar Chart */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="bg-[#0e0e0e] border border-white/[0.06] rounded-2xl p-8"
              >
                <div className="mb-6">
                  <h3 className="text-xl font-display font-bold text-white mb-1">ROI by Channel</h3>
                  <p className="text-gray-500 text-sm">Average percentage return across all active clients</p>
                </div>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={channelData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="1 6" stroke="rgba(255,255,255,0.04)" horizontal={true} vertical={false} />
                    <XAxis dataKey="channel" tick={{ fill: "#555", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#555", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="roi" name="ROI" radius={[6, 6, 0, 0]} fill="#c6f135" />
                  </BarChart>
                </ResponsiveContainer>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-gray-600 text-xs">Best: Email (420%)</span>
                  <span className="text-[#c6f135] text-xs font-bold">Avg. ROI: 290%</span>
                </div>
              </motion.div>

              {/* Mini metric cards */}
              {[
                { icon: TrendingUp, val: "340%", label: "Avg. Organic Traffic Lift", color: "#c6f135" },
                { icon: Users, val: "2.4M", label: "Monthly Impressions Generated", color: "#a78bfa" },
                { icon: Target, val: "18%", label: "Avg. Conversion Rate", color: "#60a5fa" },
                { icon: Zap, val: "4.2×", label: "Avg. Return on Ad Spend", color: "#fb923c" },
              ].map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.07 }}
                  className="bg-[#0e0e0e] border border-white/[0.06] rounded-2xl p-8 flex items-center gap-6 group hover:border-white/10 transition-colors"
                  data-testid={`metric-card-${i}`}
                >
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${m.color}18` }}>
                    <m.icon className="w-6 h-6" style={{ color: m.color }} />
                  </div>
                  <div>
                    <div className="text-4xl font-display font-black text-white tracking-tighter">{m.val}</div>
                    <div className="text-gray-500 text-sm mt-1">{m.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 6. SERVICES – Scroll-linked horizontal ──────────────────────── */}
        <section ref={hScrollRef} className="relative h-[600vh] bg-[#050505]">
          <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
            <div className="px-6 md:px-16 mb-10">
              <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="text-xs tracking-[0.3em] text-[#c6f135] uppercase font-bold mb-3">
                What we do
              </motion.p>
              <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
                className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter">
                Our Services
              </motion.h2>
              <p className="text-gray-600 text-sm mt-3">Scroll down to explore all services →</p>
            </div>

            <div className="overflow-hidden">
              <motion.div className="flex gap-5 pl-6 md:pl-16" style={{ x: hsX, width: "max-content" }}>
                {services.map((svc, idx) => (
                  <motion.div
                    key={idx}
                    className="flex-shrink-0 w-[280px] md:w-[320px] bg-[#0e0e0e] border border-white/[0.06] rounded-2xl p-8 flex flex-col gap-6 group hover:border-[#c6f135]/20 hover:bg-[#111] transition-all duration-300"
                    initial={{ opacity: 0, rotateY: 30, z: -100 }}
                    whileInView={{ opacity: 1, rotateY: 0, z: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.06 }}
                    style={{ transformStyle: "preserve-3d" }}
                    data-testid={`service-card-${idx}`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center group-hover:bg-[#c6f135]/10 transition-colors">
                      <svc.icon className="w-5 h-5 text-gray-400 group-hover:text-[#c6f135] transition-colors" />
                    </div>
                    <div>
                      <span className="text-[#c6f135]/50 text-xs font-bold font-display">{svc.num}</span>
                      <h3 className="text-xl font-display font-bold text-white mt-1 mb-3 group-hover:text-[#c6f135] transition-colors">
                        {svc.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{svc.desc}</p>
                    </div>
                    <div className="mt-auto">
                      <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-[#c6f135] group-hover:text-black group-hover:border-[#c6f135] transition-all">
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── 7. TICKER 2 (reversed) ──────────────────────────────────────── */}
        <section className="py-16 overflow-hidden border-y border-white/[0.04] bg-[#080808]">
          <ScrollingTicker
            items={["Brand Strategy", "Video Production", "PPC Advertising", "Analytics", "Growth Hacking", "Conversion Optimization", "UI/UX Design", "E-Commerce"]}
            rotate="rotate-2"
            direction="right"
          />
        </section>

        {/* ── 8. ABOUT + PROCESS ──────────────────────────────────────────── */}
        <section ref={aboutRef} className="py-32 px-6 md:px-16 bg-[#f0f0e4] text-black rounded-t-[2.5rem]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-28">
              {/* Images with parallax */}
              <div className="relative h-[500px] md:h-[700px]">
                <motion.div
                  className="absolute left-0 top-0 w-[80%] h-[85%] rounded-2xl overflow-hidden"
                  style={{ y: aboutImgY }}
                >
                  <img src="/images/team-photo.png" alt="Agntix team collaborating" className="w-full h-full object-cover" />
                </motion.div>
                <motion.div
                  className="absolute right-0 bottom-0 w-[55%] h-[50%] rounded-2xl overflow-hidden border-4 border-[#f0f0e4] shadow-2xl"
                  initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }}
                >
                  <img src="/images/case-study-2.png" alt="Our work" className="w-full h-full object-cover" />
                </motion.div>
                {/* Rating badge */}
                <motion.div
                  className="absolute top-6 right-0 bg-black text-white p-6 rounded-2xl shadow-2xl w-52"
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.5 }}
                >
                  <div className="flex text-[#c6f135] mb-2">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-4xl font-display font-black mb-1">4.9</p>
                  <p className="text-gray-400 text-xs">Based on 24+ reviews</p>
                </motion.div>
              </div>

              {/* Text */}
              <motion.div
                className="flex flex-col justify-center"
                initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              >
                <p className="text-xs tracking-[0.3em] text-gray-500 uppercase font-bold mb-5">About Our Agency</p>
                <h2 className="text-5xl md:text-6xl font-display font-black leading-tight tracking-tighter mb-8">
                  Social <span className="underline decoration-[#c6f135] decoration-4">marketing</span> &<br />advertising.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                  We provide digital experience services to start up and small businesses. We help our clients succeed by creating brand identities, digital experiences, and print materials.
                </p>
                <button
                  className="w-fit bg-black text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-gray-800 transition-all flex items-center gap-2"
                  data-testid="button-about-more"
                >
                  More About Us <ArrowUpRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>

            {/* Process steps */}
            <div className="border-t border-black/10 pt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { n: "01", title: "Research", desc: "Deep dive into your business, audience, and competitive landscape to uncover real opportunities." },
                { n: "02", title: "Ideation & Design", desc: "We work closely with you to develop creative strategies and stunning visual experiences." },
                { n: "03", title: "Development", desc: "Execute with precision. Build, launch, and iterate based on real performance data." },
              ].map((step, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="group"
                  data-testid={`process-step-${i}`}
                >
                  <div className="w-14 h-14 rounded-full border-2 border-black/10 flex items-center justify-center text-black font-display font-black text-lg mb-6 group-hover:bg-black group-hover:text-white group-hover:border-black transition-all">
                    {step.n}
                  </div>
                  <h3 className="text-2xl font-display font-black mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 9. TESTIMONIALS ─────────────────────────────────────────────── */}
        <section className="py-32 px-6 md:px-16 bg-[#080808]">
          <div className="max-w-7xl mx-auto">
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="text-xs tracking-[0.3em] text-[#c6f135] uppercase font-bold mb-4">Testimonials</motion.p>
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
              className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter mb-20">
              What clients<br />say about us.
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="bg-[#0e0e0e] border border-white/[0.06] rounded-2xl p-8 hover:border-[#c6f135]/20 transition-colors"
                  data-testid={`testimonial-card-${i}`}
                >
                  <div className="flex text-[#c6f135] mb-6">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-gray-300 leading-relaxed mb-8 text-base">&ldquo;{t.quote}&rdquo;</p>
                  <div className="flex items-center gap-4 pt-6 border-t border-white/[0.06]">
                    <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                      {t.initial}
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">{t.name}</p>
                      <p className="text-gray-500 text-xs">{t.company}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 10. TEAM ────────────────────────────────────────────────────── */}
        <section className="py-32 px-6 md:px-16 bg-[#f0f0e4] text-black">
          <div className="max-w-7xl mx-auto">
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="text-xs tracking-[0.3em] text-gray-500 uppercase font-bold mb-4">Our People</motion.p>
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
              className="text-5xl md:text-7xl font-display font-black tracking-tighter mb-20">
              Meet the minds<br />behind the magic.
            </motion.h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: "Alex Rivera", role: "Creative Director", img: "/images/team-alex.png" },
                { name: "Maya Chen", role: "SEO Strategist", img: "/images/team-maya.png" },
                { name: "Jordan Blake", role: "Social Media Lead", img: "/images/team-jordan.png" },
                { name: "Sam Patel", role: "Analytics Expert", img: "/images/team-sam.png" },
              ].map((member, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="group"
                  data-testid={`team-card-${i}`}
                >
                  <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4 border-t-2 border-transparent group-hover:border-black transition-all duration-300">
                    <img src={member.img} alt={member.name} className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <h3 className="font-display font-black text-lg">{member.name}</h3>
                  <p className="text-gray-500 text-sm">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 11. BLOG ────────────────────────────────────────────────────── */}
        <section className="py-32 px-6 md:px-16 bg-[#080808]">
          <div className="max-w-7xl mx-auto">
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="text-xs tracking-[0.3em] text-[#c6f135] uppercase font-bold mb-4">Insights</motion.p>
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
              className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter mb-20">
              Latest thinking.
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { img: "/images/blog-1.png", cat: "AI & Marketing", date: "Apr 2026", title: "The Future of AI in Digital Marketing", read: "5 min read" },
                { img: "/images/blog-2.png", cat: "SEO", date: "Mar 2026", title: "10 SEO Strategies That Work in 2026", read: "8 min read" },
                { img: "/images/blog-2.png", cat: "Social Media", date: "Mar 2026", title: "Build a Social Strategy That Converts", read: "6 min read" },
              ].map((post, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="group cursor-pointer"
                  data-testid={`blog-card-${i}`}
                >
                  <div className="relative overflow-hidden rounded-2xl aspect-[16/10] mb-6 bg-[#111]">
                    <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute top-5 left-5 bg-black/60 backdrop-blur-sm border border-white/10 text-white text-xs px-3 py-1.5 rounded-full">
                      {post.cat}
                    </span>
                  </div>
                  <p className="text-gray-600 text-xs mb-3">{post.date} · {post.read}</p>
                  <h3 className="text-xl font-display font-bold text-white leading-tight group-hover:text-[#c6f135] transition-colors underline-offset-4 group-hover:underline decoration-[#c6f135]/50">
                    {post.title}
                  </h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 12. CLIENT LOGOS – Parallax rows ────────────────────────────── */}
        <section className="py-24 bg-[#050505] overflow-hidden border-y border-white/[0.04]">
          <div className="max-w-7xl mx-auto px-6 md:px-16 mb-12">
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="text-xs tracking-[0.3em] text-gray-600 uppercase font-bold mb-3">Trusted by</motion.p>
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
              className="text-4xl font-display font-black text-white tracking-tighter">
              Brands worldwide.
            </motion.h2>
          </div>
          <LogoRow brands={["Spotify", "Nike", "Apple", "Tesla", "Google", "Amazon", "Airbnb", "Netflix"]} dir={-1} opacity={1} />
          <LogoRow brands={["Figma", "Stripe", "Notion", "Vercel", "Linear", "Loom", "Slack", "Discord"]} dir={1} opacity={0.5} />
          <LogoRow brands={["OpenAI", "Shopify", "HubSpot", "Salesforce", "Adobe", "Twitter", "Meta", "Microsoft"]} dir={-1} opacity={0.25} />
        </section>

        {/* ── 13. PRICING ─────────────────────────────────────────────────── */}
        <section className="py-32 px-6 md:px-16 bg-[#080808]">
          <div className="max-w-7xl mx-auto">
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="text-center text-xs tracking-[0.3em] text-[#c6f135] uppercase font-bold mb-4">Pricing</motion.p>
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
              className="text-center text-5xl md:text-7xl font-display font-black text-white tracking-tighter mb-4">
              Transparent pricing.
            </motion.h2>
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}
              className="text-center text-gray-500 text-lg mb-20 max-w-xl mx-auto">
              No hidden fees. No surprises. Choose a plan that fits your growth goals.
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pricingPlans.map((plan, i) => (
                <TiltCard key={i}>
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: i * 0.1 }}
                    className={`relative rounded-2xl p-8 h-full flex flex-col border transition-all ${
                      plan.highlighted
                        ? "bg-[#c6f135] border-[#c6f135] text-black"
                        : "bg-[#0e0e0e] border-white/[0.06] text-white hover:border-white/10"
                    }`}
                    style={{ transformStyle: "preserve-3d" }}
                    data-testid={`pricing-card-${i}`}
                  >
                    {plan.highlighted && (
                      <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-[#c6f135] text-xs font-bold px-4 py-1.5 rounded-full tracking-widest uppercase">
                        Most Popular
                      </span>
                    )}
                    <div className="mb-8">
                      <h3 className={`text-lg font-bold mb-2 ${plan.highlighted ? "text-black/60" : "text-gray-400"}`}>{plan.name}</h3>
                      <div className="flex items-baseline gap-1 mb-3">
                        <span className="text-6xl font-display font-black tracking-tighter">{plan.price}</span>
                        <span className={`text-sm ${plan.highlighted ? "text-black/50" : "text-gray-500"}`}>{plan.period}</span>
                      </div>
                      <p className={`text-sm leading-relaxed ${plan.highlighted ? "text-black/70" : "text-gray-500"}`}>{plan.desc}</p>
                    </div>

                    <ul className="flex flex-col gap-3 mb-8 flex-1">
                      {plan.features.map((f, j) => (
                        <li key={j} className="flex items-start gap-3 text-sm">
                          <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${plan.highlighted ? "text-black" : "text-[#c6f135]"}`} />
                          <span className={plan.highlighted ? "text-black/80" : "text-gray-300"}>{f}</span>
                        </li>
                      ))}
                      {plan.notIncluded.map((f, j) => (
                        <li key={`x-${j}`} className="flex items-start gap-3 text-sm opacity-40">
                          <span className={`w-4 h-4 flex-shrink-0 mt-0.5 text-center leading-4 ${plan.highlighted ? "text-black" : "text-gray-500"}`}>—</span>
                          <span className={plan.highlighted ? "text-black/50" : "text-gray-600"}>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      className={`w-full py-4 rounded-full font-bold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] ${
                        plan.highlighted
                          ? "bg-black text-white hover:bg-gray-900"
                          : "bg-white/5 text-white hover:bg-[#c6f135] hover:text-black border border-white/10 hover:border-transparent"
                      }`}
                      data-testid={`button-pricing-${i}`}
                    >
                      {plan.cta} <ArrowRight className="w-4 h-4 inline ml-1" />
                    </button>
                  </motion.div>
                </TiltCard>
              ))}
            </div>

            <motion.p
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={4}
              className="text-center text-gray-600 text-sm mt-10"
            >
              All plans include a 14-day free trial. No credit card required.
            </motion.p>
          </div>
        </section>

        {/* ── 14. CONTACT CTA ─────────────────────────────────────────────── */}
        <section className="py-32 px-6 md:px-16 bg-[#c6f135] relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundSize: "128px",
            }}
          />
          <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-6xl md:text-9xl font-display font-black text-black tracking-tighter leading-[0.9] mb-8">
                Ready to grow<br />your brand?
              </h2>
              <p className="text-black/60 text-xl mb-12 font-light">
                Let's create something extraordinary together.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  className="bg-black text-white px-10 py-5 rounded-full font-bold text-sm hover:bg-gray-900 transition-all hover:scale-105 flex items-center gap-2"
                  data-testid="button-cta-start"
                >
                  Start a Project <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  className="border-2 border-black text-black px-10 py-5 rounded-full font-bold text-sm hover:bg-black hover:text-white transition-all flex items-center gap-2"
                  data-testid="button-cta-call"
                >
                  Book a Free Call
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── 15. CONTACT FORM ────────────────────────────────────────────── */}
        <section className="py-32 px-6 md:px-16 bg-[#050505]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <p className="text-xs tracking-[0.3em] text-[#c6f135] uppercase font-bold mb-4">Get in Touch</p>
              <h2 className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter mb-8">
                Let's talk<br />business.
              </h2>
              <div className="flex flex-col gap-6 text-gray-500">
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold text-gray-600 mb-1">Email</p>
                  <p className="text-white font-medium">hello@agntix.com</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold text-gray-600 mb-1">Phone</p>
                  <p className="text-white font-medium">+1 555 000 0000</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold text-gray-600 mb-1">HQ</p>
                  <p className="text-white font-medium">New York, NY 10001</p>
                </div>
              </div>
              <div className="flex gap-4 mt-10">
                {["Fb", "Tw", "In", "Dr"].map((s) => (
                  <a key={s} href="#"
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:border-[#c6f135]/50 hover:text-[#c6f135] transition-all text-xs font-bold"
                    data-testid={`link-social-${s.toLowerCase()}`}>{s}</a>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5" data-testid="form-contact">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField control={form.control} name="name" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-400 text-xs uppercase tracking-widest">Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Smith" {...field} data-testid="input-name"
                            className="bg-[#0e0e0e] border-white/10 text-white placeholder:text-gray-700 focus:border-[#c6f135]/50 rounded-xl h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="email" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-400 text-xs uppercase tracking-widest">Email</FormLabel>
                        <FormControl>
                          <Input placeholder="john@company.com" {...field} data-testid="input-email"
                            className="bg-[#0e0e0e] border-white/10 text-white placeholder:text-gray-700 focus:border-[#c6f135]/50 rounded-xl h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                  <FormField control={form.control} name="company" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-400 text-xs uppercase tracking-widest">Company</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Company" {...field} data-testid="input-company"
                          className="bg-[#0e0e0e] border-white/10 text-white placeholder:text-gray-700 focus:border-[#c6f135]/50 rounded-xl h-12" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="service" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-400 text-xs uppercase tracking-widest">Service Needed</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-service"
                            className="bg-[#0e0e0e] border-white/10 text-white rounded-xl h-12 focus:border-[#c6f135]/50">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-[#111] border-white/10 text-white">
                          {["SEO Marketing", "Social Media", "Content Marketing", "Email Marketing", "Brand Strategy", "Video Production", "PPC Advertising", "Analytics", "Web Design"].map(s => (
                            <SelectItem key={s} value={s.toLowerCase().replace(/ /g, "-")}>{s}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="message" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-400 text-xs uppercase tracking-widest">Message</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Tell us about your project..." rows={5} {...field} data-testid="textarea-message"
                          className="bg-[#0e0e0e] border-white/10 text-white placeholder:text-gray-700 focus:border-[#c6f135]/50 rounded-xl resize-none" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <button type="submit"
                    className="w-full bg-[#c6f135] text-black py-4 rounded-full font-bold text-sm hover:bg-[#d4f84a] transition-all hover:scale-[1.02] active:scale-[0.98]"
                    data-testid="button-submit-contact">
                    Send Message <ArrowRight className="w-4 h-4 inline ml-1" />
                  </button>
                </form>
              </Form>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
