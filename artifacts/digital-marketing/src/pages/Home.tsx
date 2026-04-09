import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play, Star, CheckCircle2 } from "lucide-react";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollingTicker from "@/components/ScrollingTicker";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Invalid email address." }),
  company: z.string().min(2, { message: "Company name is required." }),
  service: z.string().min(1, { message: "Please select a service." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

function CountUp({ end, label }: { end: number; label: string }) {
  const [count, setCount] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 border-b md:border-b-0 md:border-r border-white/10 last:border-0">
      <div className="text-5xl md:text-7xl font-display font-bold text-white mb-2">
        {count}{label === "Client Retention" ? "%" : "+"}
      </div>
      <div className="text-gray-400 text-sm tracking-widest uppercase">{label}</div>
    </div>
  );
}

function HeroImage() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const springConfig = { damping: 20, stiffness: 200 };
  const smoothRotateX = useSpring(rotateX, springConfig);
  const smoothRotateY = useSpring(rotateY, springConfig);

  function handleMouse(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      className="flex-1 w-full relative h-[500px] lg:h-[800px] rounded-3xl perspective-1000"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: smoothRotateX, rotateY: smoothRotateY, transformStyle: "preserve-3d" }}
    >
      <div className="w-full h-full rounded-3xl overflow-hidden relative shadow-2xl">
        <img
          src="/images/hero-bg.png"
          alt="Marketing Professional"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        
        <motion.div 
          className="absolute top-8 right-8 bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center gap-3 shadow-xl"
          style={{ transform: "translateZ(50px)" }}
        >
          <div className="w-10 h-10 bg-[#c6f135] rounded-full flex items-center justify-center text-black">
            <Star className="w-5 h-5 fill-black" />
          </div>
          <div>
            <p className="text-white font-bold text-sm">4.9/5</p>
            <p className="text-gray-300 text-xs">Overall Rating</p>
          </div>
        </motion.div>

        <motion.div 
          className="absolute bottom-8 left-8 bg-white text-black rounded-2xl p-4 flex flex-col gap-1 shadow-xl"
          style={{ transform: "translateZ(80px)" }}
        >
          <p className="font-bold text-2xl">125+</p>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Projects Delivered</p>
        </motion.div>
      </div>
    </motion.div>
  );
}

function CaseStudyCard({ study, idx }: { study: any, idx: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-50, 50], [10, -10]);
  const rotateY = useTransform(x, [-50, 50], [-10, 10]);

  const smoothRotateX = useSpring(rotateX, { damping: 20, stiffness: 200 });
  const smoothRotateY = useSpring(rotateY, { damping: 20, stiffness: 200 });

  function handleMouse(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: idx * 0.1 }}
      className="group cursor-pointer perspective-1000"
      data-testid={`card-casestudy-${idx}`}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div 
        className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6 border border-white/5 transition-all duration-300 group-hover:border-[#c6f135]/30 group-hover:shadow-[0_0_30px_rgba(198,241,53,0.15)]"
        style={{ rotateX: smoothRotateX, rotateY: smoothRotateY, transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10" />
        <img
          src={study.image}
          alt={study.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-6 left-6 z-20 flex gap-2">
          {idx === 0 && (
            <span className="bg-[#c6f135] text-black px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
              Featured
            </span>
          )}
          <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full text-xs font-medium">
            {study.category}
          </span>
        </div>
        <div className="absolute bottom-6 right-6 z-20 w-12 h-12 bg-[#c6f135] rounded-full flex items-center justify-center text-black opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight className="w-5 h-5" />
        </div>
      </motion.div>
      <h3 className="text-2xl font-display font-bold text-white group-hover:text-[#c6f135] transition-colors mb-1">
        {study.title}
      </h3>
      <p className="text-gray-400 text-sm font-medium">{study.year} • {study.client}</p>
    </motion.div>
  );
}

export default function Home() {
  const { scrollYProgress } = useScroll();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof contactFormSchema>>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      service: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof contactFormSchema>) {
    toast({
      title: "Message Sent Successfully!",
      description: "We will get back to you within 24 hours.",
    });
    form.reset();
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const caseStudies = [
    { title: "Product Packaging", category: "Branding", image: "/images/case-study-1.png", year: "2025", client: "Aura Skincare" },
    { title: "Mobile App UI", category: "Design", image: "/images/case-study-2.png", year: "2024", client: "FinTech Pro" },
    { title: "Brand Identity", category: "Identity", image: "/images/case-study-3.png", year: "2024", client: "Nexus Core" },
  ];

  const services = [
    { num: "01", title: "Brand Strategy", desc: "Define your voice and position in the market.", image: "/images/case-study-3.png" },
    { num: "02", title: "Video Production", desc: "High quality cinematic video content for your brand.", image: "/images/case-study-2.png" },
    { num: "03", title: "PPC Advertising", desc: "Data-driven paid campaigns that convert.", image: "/images/hero-bg.png" },
    { num: "04", title: "Analytics & Reporting", desc: "Deep insights into your customer behavior.", image: "/images/blog-2.png" },
    { num: "05", title: "SEO Marketing", desc: "Optimize your website to rank higher in search engine results.", image: "/images/blog-1.png" },
    { num: "06", title: "Social Marketing", desc: "Build brand awareness and engage with your audience on social.", image: "/images/blog-3.png" },
    { num: "07", title: "Content Marketing", desc: "Create and distribute valuable, relevant, and consistent content.", image: "/images/case-study-1.png" },
    { num: "08", title: "Email Marketing", desc: "Reach your audience directly in their inbox with targeted campaigns.", image: "/images/hero-bg.png" },
  ];

  const [activeService, setActiveService] = useState<number | null>(null);

  const testimonials = [
    { quote: "Agntix transformed our online presence completely. Our organic traffic increased by 340% in just 6 months.", name: "Sarah Mitchell", company: "TechFlow Inc", initial: "S", color: "bg-purple-500" },
    { quote: "Their social media strategy drove real conversions, not just vanity metrics. Revenue up 180% YoY.", name: "James Chen", company: "Nexus Retail", initial: "J", color: "bg-blue-500" },
    { quote: "The team is professional, creative, and truly data-driven. Best investment we made for our digital presence.", name: "Priya Sharma", company: "FinanceFirst", initial: "P", color: "bg-orange-500" },
  ];

  const team = [
    { name: "Alex Rivera", role: "Creative Director", image: "/images/team-alex.png" },
    { name: "Maya Chen", role: "SEO Strategist", image: "/images/team-maya.png" },
    { name: "Jordan Blake", role: "Social Media Lead", image: "/images/team-jordan.png" },
    { name: "Sam Patel", role: "Analytics Expert", image: "/images/team-sam.png" },
  ];

  const blogs = [
    { title: "The Future of AI in Digital Marketing", tag: "Technology", date: "Oct 12, 2025", read: "5 min read", image: "/images/blog-1.png" },
    { title: "10 SEO Strategies That Actually Work in 2026", tag: "SEO", date: "Sep 28, 2025", read: "8 min read", image: "/images/blog-2.png" },
    { title: "How to Build a Social Media Strategy That Converts", tag: "Social", date: "Sep 15, 2025", read: "6 min read", image: "/images/blog-3.png" },
  ];

  // Parallax values for About Section
  const { scrollYProgress: aboutScroll } = useScroll();
  const y1 = useTransform(aboutScroll, [0, 1], [0, -100]);
  const y2 = useTransform(aboutScroll, [0, 1], [0, -200]);

  // Parallax for 3D showcase
  const row1X = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const row2X = useTransform(scrollYProgress, [0, 1], [-500, 0]);
  const row3X = useTransform(scrollYProgress, [0, 1], [0, -700]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-[100dvh] w-full bg-background overflow-x-hidden"
    >
      <Helmet>
        <title>Agntix — Award-Winning Digital Marketing Agency</title>
        <meta name="description" content="Agntix is a top-rated digital marketing agency specializing in SEO, social media, content, and email marketing. 98% client retention. 125+ projects completed." />
        <meta property="og:title" content="Agntix — Award-Winning Digital Marketing Agency" />
        <meta property="og:description" content="Agntix is a top-rated digital marketing agency specializing in SEO, social media, content, and email marketing. 98% client retention. 125+ projects completed." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://agntix.com" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Agntix",
              "image": "https://agntix.com/images/hero-bg.png",
              "description": "Agntix is a top-rated digital marketing agency specializing in SEO, social media, content, and email marketing.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "New York, NY",
                "addressLocality": "New York",
                "addressRegion": "NY",
                "addressCountry": "US"
              },
              "telephone": "+1 555 000 0000"
            }
          `}
        </script>
      </Helmet>

      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-[#c6f135] z-[100] transform origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      <Navbar />

      <main>
        {/* 1. HERO SECTION */}
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between min-h-[100vh] overflow-hidden">
          {/* Animated Glow Orbs */}
          <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-[#c6f135]/10 blur-[100px] rounded-full animate-pulse pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] bg-[#c6f135]/5 blur-[100px] rounded-full animate-pulse pointer-events-none delay-1000" />

          {/* Left Side Follow Text */}
          <div className="hidden lg:flex flex-col items-center gap-6 absolute left-6 top-1/2 -translate-y-1/2 z-20">
            <span className="text-gray-500 text-xs font-bold tracking-widest" style={{ writingMode: 'vertical-rl' }}>FOLLOW</span>
            <div className="w-[1px] h-12 bg-gray-700"></div>
            <div className="flex flex-col gap-4 text-gray-500">
              <a href="#" className="hover:text-white transition-colors" aria-label="Facebook">Fb</a>
              <a href="#" className="hover:text-white transition-colors" aria-label="Twitter">Tw</a>
              <a href="#" className="hover:text-white transition-colors" aria-label="LinkedIn">In</a>
            </div>
          </div>

          {/* Right Side Award Text */}
          <div className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 z-20">
            <span className="text-gray-500 text-xs font-bold tracking-[0.3em] uppercase" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
              Award Winning Agency
            </span>
          </div>

          {/* Hero Content */}
          <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div 
              className="flex-1 z-10 pt-12 lg:pt-0"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#c6f135] rounded-full flex items-center justify-center text-black">
                  <Star className="w-5 h-5 fill-black" />
                </div>
                <span className="text-gray-300 font-medium tracking-wide uppercase text-sm border border-white/10 rounded-full px-4 py-2 bg-white/5 backdrop-blur-sm">
                  Top Rated Marketing Agency
                </span>
              </motion.div>
              
              <motion.h1 
                variants={fadeInUp}
                className="text-6xl md:text-8xl lg:text-[110px] leading-[0.9] font-display font-bold text-white mb-8"
              >
                Digital<br />marketing<br />
                <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>agency.</span>
              </motion.h1>

              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-start sm:items-center gap-8 mb-12">
                <button 
                  className="bg-[#c6f135] text-black px-8 py-4 rounded-full font-bold text-base hover:bg-[#b8f527] transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                  data-testid="button-hero-cta"
                >
                  Let's Talk <ArrowUpRight className="w-5 h-5" />
                </button>
                
                <div className="flex items-center gap-4">
                  <button aria-label="Play video" className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors" data-testid="button-hero-play">
                    <Play className="w-5 h-5 ml-1 fill-current" />
                  </button>
                  <span className="text-white font-medium">How we work</span>
                </div>
              </motion.div>
            </motion.div>

            <HeroImage />
          </div>
        </section>

        {/* 2. SCROLLING TICKER */}
        <section className="py-12 overflow-hidden bg-black relative z-10">
          <ScrollingTicker 
            items={["Digital marketing", "Product marketing", "Research marketing", "Website marketing", "Lifetime Update", "Brand Design"]}
            rotate="-rotate-2"
          />
        </section>

        {/* 3. STATS COUNTER SECTION */}
        <section className="py-20 px-6 md:px-12 bg-[#0a0a0a] border-y border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 border border-white/10 rounded-3xl bg-black/50 backdrop-blur-sm">
              <CountUp end={98} label="Client Retention" />
              <CountUp end={125} label="Projects Completed" />
              <CountUp end={24} label="Countries" />
              <CountUp end={8} label="Years Experience" />
            </div>
          </div>
        </section>

        {/* 4. CASE STUDIES */}
        <section className="py-24 px-6 md:px-12 bg-background relative">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
            >
              <div>
                <span className="text-[#c6f135] uppercase tracking-widest text-sm font-bold mb-4 block">Portfolio</span>
                <h2 className="text-5xl md:text-7xl font-display font-bold text-white max-w-2xl leading-tight">
                  Our exclusive<br />Case studies
                </h2>
              </div>
              <button 
                className="w-fit border border-white/20 text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-black transition-colors flex items-center gap-2"
                data-testid="button-view-all-projects"
              >
                View All Projects <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {caseStudies.map((study, idx) => (
                <CaseStudyCard key={idx} study={study} idx={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* 5. SERVICES (ACCORDION) */}
        <section className="py-24 px-6 md:px-12 bg-[#0a0a0a]">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeInUp}
                className="sticky top-32"
              >
                <span className="text-[#c6f135] uppercase tracking-widest text-sm font-bold mb-4 block">Capabilities</span>
                <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
                  What we<br />can do for<br />you.
                </h2>
                <p className="text-gray-400 leading-relaxed mb-8">
                  We deliver comprehensive digital marketing solutions designed to elevate your brand and drive measurable growth.
                </p>
                <button 
                  className="bg-[#c6f135] text-black px-8 py-4 rounded-full font-bold hover:bg-[#b8f527] transition-all flex items-center gap-2"
                  data-testid="button-all-services"
                >
                  All Services <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>

            <div className="lg:w-2/3 flex flex-col border-t border-white/10 relative">
              {services.map((service, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  onMouseEnter={() => setActiveService(idx)}
                  onMouseLeave={() => setActiveService(null)}
                  className="group border-b border-white/10 py-6 md:py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 hover:bg-white/[0.02] px-4 -mx-4 transition-colors cursor-pointer relative overflow-hidden"
                  data-testid={`row-service-${idx}`}
                >
                  <div className="flex items-start gap-6 md:gap-12 relative z-10">
                    <span className="text-gray-600 font-display font-light text-2xl group-hover:text-[#c6f135] transition-colors">{service.num}</span>
                    <div>
                      <h3 className="text-2xl md:text-4xl font-display font-bold text-white mb-2 group-hover:text-[#c6f135] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-400 max-w-sm text-sm md:text-base">
                        {service.desc}
                      </p>
                    </div>
                  </div>
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-[#c6f135] group-hover:text-black group-hover:border-[#c6f135] transition-all shrink-0 z-10 self-end md:self-center">
                    <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6" />
                  </div>

                  <AnimatePresence>
                    {activeService === idx && (
                      <motion.div 
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="absolute right-0 top-0 bottom-0 w-1/2 hidden md:block z-0 pointer-events-none"
                      >
                        <div className="w-full h-full relative">
                          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent z-10"></div>
                          {service.image ? (
                            <img src={service.image} alt={service.title} className="w-full h-full object-cover opacity-60" />
                          ) : (
                            <div className="w-full h-full bg-[#c6f135]/20 backdrop-blur-3xl"></div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. SERVICES TICKER (REVERSED) */}
        <section className="py-12 overflow-hidden bg-[#0a0a0a]">
          <div className="relative w-full overflow-hidden bg-white py-4 rotate-2">
            <div className="ticker-content-reverse">
              <div className="flex items-center whitespace-nowrap">
                {[...Array(4)].fill("Brand Strategy • Video Production • PPC Advertising • Analytics • Growth Hacking • Conversion Rate Optimization •").map((text, i) => (
                  <span key={i} className="text-black font-display font-bold text-2xl uppercase mx-6">
                    {text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. ABOUT + PROCESS */}
        <section className="py-24 px-6 md:px-12 bg-[#f5f5e8] text-black rounded-t-[3rem] relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-16 mb-24">
              <div className="lg:w-1/2 relative h-[500px] md:h-[600px] perspective-1000">
                <motion.div 
                  className="absolute inset-0 rounded-3xl overflow-hidden z-10 shadow-2xl"
                  style={{ y: y1 }}
                >
                  <img 
                    src="/images/team-photo.png" 
                    alt="Our Team" 
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                
                <motion.div 
                  className="absolute -bottom-10 -right-10 w-2/3 aspect-square rounded-3xl overflow-hidden z-20 shadow-2xl border-4 border-[#f5f5e8] hidden md:block"
                  style={{ y: y2 }}
                >
                  <img 
                    src="/images/case-study-3.png" 
                    alt="Creative Process" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
                </motion.div>

                {/* Rating float */}
                <motion.div 
                  className="absolute top-10 -left-6 bg-black text-white p-6 rounded-2xl shadow-xl w-48 z-30"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex text-[#c6f135] mb-2">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-3xl font-display font-bold mb-1">4.9</p>
                  <p className="text-gray-400 text-xs">Based on 24+ Reviews from satisfied clients</p>
                </motion.div>
              </div>

              <motion.div 
                className="lg:w-1/2 flex flex-col justify-center"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
                  Social marketing &<br />
                  <span className="relative inline-block">
                    <span className="relative z-10">advertising.</span>
                    <span className="absolute bottom-2 left-0 w-full h-4 bg-[#c6f135]/50 z-0"></span>
                  </span>
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-8 max-w-lg">
                  We blend creative vision with data-driven strategy. Our team of experts works tirelessly to position your brand at the forefront of your industry, ensuring every campaign delivers maximum ROI.
                </p>
                
                <ul className="space-y-4 mb-10">
                  {['Data-Driven Strategy', 'Creative Excellence', 'Transparent Reporting'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-medium text-gray-800">
                      <CheckCircle2 className="text-black w-6 h-6" /> {item}
                    </li>
                  ))}
                </ul>

                <button 
                  className="w-fit bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-all flex items-center gap-2 hover:scale-105"
                  data-testid="button-about-more"
                >
                  More About Us <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>

            {/* Process Steps */}
            <div className="border-t border-gray-300 pt-16">
              <div className="text-center mb-16">
                <h3 className="text-4xl md:text-5xl font-display font-bold">Our Process</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                {/* Connector line (hidden on mobile) */}
                <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-gray-300 border-dashed border-t-2" />
                
                {[
                  { title: "Research & Strategy", desc: "We analyze your market, competitors, and audience to craft a winning plan." },
                  { title: "Ideation & Design", desc: "Our creative team develops concepts that capture your brand's unique essence." },
                  { title: "Execution & Growth", desc: "We launch, monitor, and continuously optimize for peak performance." }
                ].map((step, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, delay: idx * 0.2 }}
                    className="relative z-10 flex flex-col items-center text-center"
                  >
                    <div className="w-24 h-24 bg-white border border-gray-200 rounded-full flex items-center justify-center text-3xl font-display font-bold mb-6 shadow-sm group hover:bg-[#c6f135] hover:border-[#c6f135] transition-colors duration-300">
                      {idx + 1}
                    </div>
                    <h4 className="text-2xl font-bold font-display mb-4">{step.title}</h4>
                    <p className="text-gray-600 max-w-xs">{step.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. TESTIMONIALS */}
        <section className="py-24 px-6 md:px-12 bg-background border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">What our clients say</h2>
              <p className="text-gray-400">Don't just take our word for it.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((test, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 hover:border-l-4 hover:border-l-[#c6f135] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex text-[#c6f135] mb-6">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                    <p className="text-gray-300 text-lg leading-relaxed mb-8 italic">"{test.quote}"</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full ${test.color} flex items-center justify-center text-white font-bold font-display text-xl`}>
                      {test.initial}
                    </div>
                    <div>
                      <p className="text-white font-bold">{test.name}</p>
                      <p className="text-gray-500 text-sm">{test.company}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. TEAM */}
        <section className="py-24 px-6 md:px-12 bg-[#fcfcf9] text-black">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
            >
              <div>
                <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">Meet the minds<br />behind the magic</h2>
              </div>
              <button className="w-fit bg-transparent border border-black text-black px-8 py-3 rounded-full font-bold hover:bg-black hover:text-white transition-colors">
                View All Team
              </button>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group relative"
                >
                  <div className="overflow-hidden rounded-2xl aspect-[4/5] mb-4 bg-gray-200">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 group-hover:-translate-y-2 group-hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-[#c6f135] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                    <h3 className="text-xl font-bold font-display mb-1">{member.name}</h3>
                    <p className="text-gray-500 text-sm">{member.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. BLOG / INSIGHTS */}
        <section className="py-24 px-6 md:px-12 bg-background border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              className="flex justify-between items-end mb-12"
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white">Latest insights</h2>
              <button className="hidden md:flex items-center gap-2 text-white hover:text-[#c6f135] transition-colors font-medium">
                Read all articles <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {blogs.map((blog, idx) => (
                <motion.article
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="group cursor-pointer flex flex-col"
                  data-cursor="pointer"
                >
                  <div className="overflow-hidden rounded-2xl aspect-video mb-6 relative">
                    <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 bg-white text-black px-3 py-1 rounded-full text-xs font-bold">
                      {blog.tag}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-gray-500 text-sm mb-3">
                    <span>{blog.date}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-500"></span>
                    <span>{blog.read}</span>
                  </div>
                  <h3 className="text-2xl font-bold font-display text-white mb-4 group-hover:-translate-y-1 transition-transform duration-300">
                    <span className="bg-gradient-to-r from-[#c6f135] to-[#c6f135] bg-[length:0%_2px] bg-no-repeat bg-left-bottom group-hover:bg-[length:100%_2px] transition-all duration-500">
                      {blog.title}
                    </span>
                  </h3>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 11. 3D SCROLL PARALLAX SHOWCASE */}
        <section className="py-32 bg-[#050505] overflow-hidden relative border-y border-white/5">
          <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none" />
          <div className="text-center mb-20 relative z-10">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">Trusted by brands worldwide</h2>
          </div>
          
          <div className="flex flex-col gap-12 relative z-10 opacity-80 perspective-1000">
            <motion.div style={{ x: row1X }} className="flex gap-16 whitespace-nowrap text-5xl md:text-7xl font-display font-black text-white/40">
              {['Spotify', 'Nike', 'Apple', 'Tesla', 'Google', 'Amazon', 'Spotify', 'Nike', 'Apple'].map((brand, i) => (
                <span key={i} className="hover:text-white transition-colors cursor-default">{brand}</span>
              ))}
            </motion.div>
            
            <motion.div style={{ x: row2X }} className="flex gap-16 whitespace-nowrap text-6xl md:text-8xl font-display font-black text-white/20">
              {['Netflix', 'Airbnb', 'Samsung', 'Microsoft', 'Meta', 'Netflix', 'Airbnb', 'Samsung'].map((brand, i) => (
                <span key={i} className="hover:text-[#c6f135] transition-colors cursor-default">{brand}</span>
              ))}
            </motion.div>

            <motion.div style={{ x: row3X }} className="flex gap-16 whitespace-nowrap text-5xl md:text-7xl font-display font-black text-white/10">
              {['Uber', 'Twitch', 'Stripe', 'Discord', 'Vercel', 'Figma', 'Uber', 'Twitch', 'Stripe'].map((brand, i) => (
                <span key={i} className="hover:text-white transition-colors cursor-default">{brand}</span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 12. CONTACT CTA */}
        <section className="py-32 bg-[#c6f135] text-black text-center px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none" />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto relative z-10"
          >
            <h2 className="text-6xl md:text-8xl font-display font-bold mb-6 leading-none">
              Ready to grow<br />your brand?
            </h2>
            <p className="text-xl md:text-2xl font-medium text-black/80 mb-10">
              Let's create something extraordinary together.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button 
                className="w-full sm:w-auto bg-black text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-gray-900 transition-all hover:scale-105 active:scale-95 inline-flex items-center justify-center gap-3"
                data-testid="button-final-cta"
              >
                Start a Project <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                className="w-full sm:w-auto bg-transparent border-2 border-black text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-black hover:text-white transition-all hover:scale-105 active:scale-95 inline-flex items-center justify-center gap-3"
              >
                Book a Free Call
              </button>
            </div>
          </motion.div>
        </section>

        {/* 13. CONTACT FORM */}
        <section className="py-24 px-6 md:px-12 bg-background relative overflow-hidden" id="contact">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="sticky top-32"
              >
                <h2 className="text-5xl font-display font-bold text-white mb-6">Get in touch</h2>
                <p className="text-gray-400 mb-12">
                  Have a project in mind or want to explore how we can help your brand grow? Drop us a message.
                </p>

                <div className="space-y-8">
                  <div>
                    <h4 className="text-sm uppercase tracking-wider text-gray-500 font-bold mb-2">Email Us</h4>
                    <p className="text-xl text-white font-medium hover:text-[#c6f135] transition-colors cursor-pointer">hello@agntix.com</p>
                  </div>
                  <div>
                    <h4 className="text-sm uppercase tracking-wider text-gray-500 font-bold mb-2">Call Us</h4>
                    <p className="text-xl text-white font-medium hover:text-[#c6f135] transition-colors cursor-pointer">+1 555 000 0000</p>
                  </div>
                  <div>
                    <h4 className="text-sm uppercase tracking-wider text-gray-500 font-bold mb-2">Visit Us</h4>
                    <p className="text-xl text-white font-medium">New York, NY<br />United States</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div 
              className="lg:w-2/3 bg-[#0a0a0a] border border-white/10 p-8 md:p-12 rounded-3xl"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-300">Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" className="bg-transparent border-white/20 focus:border-[#c6f135] focus:ring-1 focus:ring-[#c6f135] text-white" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-300">Email</FormLabel>
                          <FormControl>
                            <Input placeholder="john@example.com" className="bg-transparent border-white/20 focus:border-[#c6f135] focus:ring-1 focus:ring-[#c6f135] text-white" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Company</FormLabel>
                        <FormControl>
                          <Input placeholder="Your company name" className="bg-transparent border-white/20 focus:border-[#c6f135] focus:ring-1 focus:ring-[#c6f135] text-white" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Service Needed</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-transparent border-white/20 focus:border-[#c6f135] focus:ring-1 focus:ring-[#c6f135] text-white">
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-[#0a0a0a] border-white/20 text-white">
                            <SelectItem value="seo">SEO Marketing</SelectItem>
                            <SelectItem value="social">Social Media</SelectItem>
                            <SelectItem value="content">Content Strategy</SelectItem>
                            <SelectItem value="email">Email Marketing</SelectItem>
                            <SelectItem value="brand">Brand Strategy</SelectItem>
                            <SelectItem value="video">Video Production</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about your project..." 
                            className="bg-transparent border-white/20 focus:border-[#c6f135] focus:ring-1 focus:ring-[#c6f135] text-white min-h-[150px]" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <button type="submit" className="w-full bg-[#c6f135] text-black px-8 py-4 rounded-full font-bold hover:bg-[#b8f527] transition-colors flex items-center justify-center gap-2">
                    Send Message <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </Form>
            </motion.div>
          </div>
        </section>

      </main>

      <Footer />
    </motion.div>
  );
}
