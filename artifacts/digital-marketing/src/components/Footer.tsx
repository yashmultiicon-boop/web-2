import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white py-20 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="text-3xl font-display font-bold tracking-tighter mb-6 block" data-testid="link-footer-logo">
            Agntix<span className="text-[#c6f135]">.</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-8">
            We are a digital marketing agency that helps brands grow through strategy, creativity, and performance marketing.
          </p>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6 font-display">Services</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><a href="#" className="hover:text-[#c6f135] transition-colors" data-testid="link-footer-service-seo">SEO Marketing</a></li>
            <li><a href="#" className="hover:text-[#c6f135] transition-colors" data-testid="link-footer-service-social">Social Marketing</a></li>
            <li><a href="#" className="hover:text-[#c6f135] transition-colors" data-testid="link-footer-service-content">Content Marketing</a></li>
            <li><a href="#" className="hover:text-[#c6f135] transition-colors" data-testid="link-footer-service-email">Email Marketing</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6 font-display">Company</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><a href="#" className="hover:text-[#c6f135] transition-colors" data-testid="link-footer-about">About Us</a></li>
            <li><a href="#" className="hover:text-[#c6f135] transition-colors" data-testid="link-footer-projects">Projects</a></li>
            <li><a href="#" className="hover:text-[#c6f135] transition-colors" data-testid="link-footer-team">Our Team</a></li>
            <li><a href="#" className="hover:text-[#c6f135] transition-colors" data-testid="link-footer-contact">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6 font-display">Newsletter</h4>
          <p className="text-sm text-gray-400 mb-4">Subscribe to our newsletter for the latest updates.</p>
          <div className="flex bg-white/5 rounded-full p-1 border border-white/10">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-transparent border-none outline-none text-sm px-4 w-full text-white placeholder:text-gray-500"
              data-testid="input-newsletter"
            />
            <button 
              className="bg-[#c6f135] text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-[#b8f527] transition-colors"
              data-testid="button-newsletter-submit"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500">© 2025 Agntix. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="text-gray-500 hover:text-white transition-colors" data-testid="link-social-fb">Facebook</a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors" data-testid="link-social-tw">Twitter</a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors" data-testid="link-social-ig">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
