import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play, Star, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollingTicker from "@/components/ScrollingTicker";

export default function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const services = [
    { num: "05", title: "SEO Marketing", desc: "Optimize your website to rank higher in search engine results." },
    { num: "06", title: "Social Marketing", desc: "Build brand awareness and engage with your audience on social." },
    { num: "07", title: "Content Marketing", desc: "Create and distribute valuable, relevant, and consistent content." },
    { num: "08", title: "Email Marketing", desc: "Reach your audience directly in their inbox with targeted campaigns." },
  ];

  const caseStudies = [
    { title: "Product Packaging", category: "Branding", image: "/images/case-study-1.png" },
    { title: "Mobile App UI", category: "Design", image: "/images/case-study-2.png" },
    { title: "Brand Identity", category: "Identity", image: "/images/case-study-3.png" },
  ];

  return (
    <div className="min-h-[100dvh] w-full bg-background overflow-x-hidden">
      <Navbar />

      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between min-h-[90vh]">
        
        {/* Left Side Follow Text (Hidden on mobile) */}
        <div className="hidden lg:flex flex-col items-center gap-6 absolute left-6 top-1/2 -translate-y-1/2">
          <span className="text-gray-500 text-xs font-bold tracking-widest" style={{ writingMode: 'vertical-rl' }}>FOLLOW</span>
          <div className="w-[1px] h-12 bg-gray-700"></div>
          <div className="flex flex-col gap-4 text-gray-500">
            <a href="#" className="hover:text-white transition-colors" data-testid="link-hero-fb">Fb</a>
            <a href="#" className="hover:text-white transition-colors" data-testid="link-hero-tw">Tw</a>
            <a href="#" className="hover:text-white transition-colors" data-testid="link-hero-in">In</a>
          </div>
        </div>

        {/* Right Side Award Text (Hidden on mobile) */}
        <div className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2">
          <span className="text-gray-500 text-xs font-bold tracking-[0.3em] uppercase" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
            Award Winning Agency
          </span>
        </div>

        {/* Hero Content */}
        <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            className="flex-1 z-10"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#c6f135] rounded-full flex items-center justify-center text-black">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round"><path d="m11.6 16.8-3.4-2L6 14.3l-2.7-1.1c-.8-.3-1.3-1.1-1.3-2V9.6c0-.9.5-1.7 1.3-2l2.7-1.1 2.2-.5 3.4-2c1-.6 2.3-.2 2.7.8l3.6 10.3c.4 1-.2 2.3-.8 2.7l-3.4 2c-.6.4-1.5.2-2.1-.3Z"/><path d="M22 6.5A13.2 13.2 0 0 0 16 2"/></svg>
              </div>
              <span className="text-gray-300 font-medium tracking-wide uppercase text-sm border border-white/10 rounded-full px-4 py-2">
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
                <button className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors" data-testid="button-hero-play">
                  <Play className="w-5 h-5 ml-1" />
                </button>
                <span className="text-white font-medium">How we work</span>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
              <div>
                <p className="text-4xl font-display font-bold text-white mb-2">98<span className="text-[#c6f135]">%</span></p>
                <p className="text-gray-400 text-sm">Client Retention Rate</p>
              </div>
              <div>
                <p className="text-4xl font-display font-bold text-white mb-2">125<span className="text-[#c6f135]">+</span></p>
                <p className="text-gray-400 text-sm">Completed Projects</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="flex-1 w-full relative h-[600px] lg:h-[800px] rounded-3xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          >
            <img 
              src="/images/hero-bg.png" 
              alt="Marketing Professional" 
              className="w-full h-full object-cover object-center"
            />
            {/* Decorative elements on image */}
            <div className="absolute top-8 right-8 bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-[#c6f135] rounded-full flex items-center justify-center text-black">
                <Star className="w-5 h-5 fill-black" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">4.9/5</p>
                <p className="text-gray-300 text-xs">Overall Rating</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. SCROLLING TICKER */}
      <section className="py-20 overflow-hidden">
        <ScrollingTicker 
          items={["Digital marketing", "Product marketing", "Research marketing", "Website marketing", "Lifetime Update", "Brand Design"]}
          rotate="-rotate-2"
        />
      </section>

      {/* 3. CASE STUDIES */}
      <section className="py-24 px-6 md:px-12 bg-[#0a0a0a]">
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
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group cursor-pointer"
                data-testid={`card-casestudy-${idx}`}
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10" />
                  <img 
                    src={study.image} 
                    alt={study.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-6 left-6 z-20">
                    <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full text-xs font-medium">
                      {study.category}
                    </span>
                  </div>
                  <div className="absolute bottom-6 right-6 z-20 w-12 h-12 bg-[#c6f135] rounded-full flex items-center justify-center text-black opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="text-2xl font-display font-bold text-white group-hover:text-[#c6f135] transition-colors">
                  {study.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="sticky top-32"
            >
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

          <div className="lg:w-2/3 flex flex-col border-t border-white/10">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group border-b border-white/10 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-white/[0.02] px-4 -mx-4 transition-colors cursor-pointer"
                data-testid={`row-service-${idx}`}
              >
                <div className="flex items-start gap-6 md:gap-12">
                  <span className="text-gray-600 font-display font-light text-2xl group-hover:text-[#c6f135] transition-colors">{service.num}</span>
                  <div>
                    <h3 className="text-2xl md:text-4xl font-display font-bold text-white mb-3 group-hover:text-[#c6f135] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 max-w-md">
                      {service.desc}
                    </p>
                  </div>
                </div>
                <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-[#c6f135] group-hover:text-black group-hover:border-[#c6f135] transition-all shrink-0">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 & 6. ABOUT + PROCESS */}
      <section className="py-24 px-6 md:px-12 bg-[#f5f5e8] text-black rounded-t-[3rem]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 mb-24">
            <motion.div 
              className="lg:w-1/2 relative"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative rounded-3xl overflow-hidden aspect-square">
                <img 
                  src="/images/team-photo.png" 
                  alt="Our Team" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Rating float */}
              <div className="absolute -bottom-8 -right-8 bg-black text-white p-8 rounded-[2rem] shadow-xl w-64">
                <div className="flex text-[#c6f135] mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-4xl font-display font-bold mb-1">4.9</p>
                <p className="text-gray-400 text-sm">Based on 24+ Reviews from satisfied clients</p>
              </div>
            </motion.div>

            <motion.div 
              className="lg:w-1/2 flex flex-col justify-center"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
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
                className="w-fit bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-all flex items-center gap-2"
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
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.2 }}
                  className="relative z-10 flex flex-col items-center text-center"
                >
                  <div className="w-24 h-24 bg-white border border-gray-200 rounded-full flex items-center justify-center text-3xl font-display font-bold mb-6 shadow-sm">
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

      {/* 7. TRANSITION CTA */}
      <section className="py-32 bg-[#c6f135] text-black text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-6xl md:text-8xl font-display font-bold mb-10 leading-none">
            Ready to grow<br />your business?
          </h2>
          <button 
            className="bg-black text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-gray-900 transition-all hover:scale-105 active:scale-95 inline-flex items-center gap-3"
            data-testid="button-final-cta"
          >
            Call For Joining <ArrowUpRight className="w-6 h-6" />
          </button>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
