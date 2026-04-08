import { Link } from "wouter";
import { ChevronDown, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const navItems = [
    { label: "Demo", hasDropdown: true },
    { label: "Pages", hasDropdown: true },
    { label: "Projects", hasDropdown: true },
    { label: "Blog", hasDropdown: true },
    { label: "Shop", hasDropdown: true },
    { label: "Contact", hasDropdown: false },
  ];

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 md:px-12 bg-background/80 backdrop-blur-md border-b border-white/5"
    >
      <div className="flex items-center">
        <Link href="/" className="text-2xl font-display font-bold tracking-tighter text-white" data-testid="link-logo">
          Agntix<span className="text-[#c6f135]">.</span>
        </Link>
      </div>

      <div className="hidden lg:flex items-center gap-8">
        {navItems.map((item, idx) => (
          <div key={idx} className="flex items-center gap-1 group cursor-pointer" data-testid={`nav-item-${item.label.toLowerCase()}`}>
            <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{item.label}</span>
            {item.hasDropdown && <ChevronDown className="w-4 h-4 text-gray-500 group-hover:text-[#c6f135] transition-colors" />}
          </div>
        ))}
      </div>

      <div className="flex items-center">
        <button 
          className="hidden md:flex items-center gap-2 bg-[#c6f135] text-black px-6 py-3 rounded-full font-bold text-sm hover:bg-[#b8f527] transition-all hover:scale-105 active:scale-95"
          data-testid="button-nav-cta"
        >
          Send A Message <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.nav>
  );
}
