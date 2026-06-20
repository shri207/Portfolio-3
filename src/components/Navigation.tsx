import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-[100] transition-colors duration-500 border-b border-matte-black/5 ${
        isScrolled ? 'bg-ivory/95 backdrop-blur-md py-4' : 'bg-ivory/80 backdrop-blur-sm py-6'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="font-serif text-xl font-semibold tracking-[0.3em] uppercase text-matte-black">
          Atelier Beauté
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[10px] uppercase tracking-widest font-medium text-matte-black/80 hover:text-champagne transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
          
          <a href="#book" className="ml-4 px-6 py-2.5 bg-matte-black text-ivory text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-champagne transition-colors duration-300">
            Book Appointment
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden z-50 text-current"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6 text-matte-black" />
          ) : (
            <Menu className="w-6 h-6 text-matte-black" />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <motion.div 
        className="fixed inset-0 bg-ivory z-40 flex flex-col items-center justify-center lg:hidden"
        initial={{ opacity: 0, y: '-100%' }}
        animate={{ 
          opacity: mobileMenuOpen ? 1 : 0, 
          y: mobileMenuOpen ? '0%' : '-100%' 
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex flex-col items-center gap-8">
          {navLinks.map((link, idx) => (
            <motion.a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-3xl text-matte-black hover:text-champagne transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: mobileMenuOpen ? 1 : 0, y: mobileMenuOpen ? 0 : 20 }}
              transition={{ delay: 0.1 * idx, duration: 0.5 }}
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a
            href="#book"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-8 px-8 py-4 bg-matte-black text-ivory uppercase tracking-widest text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: mobileMenuOpen ? 1 : 0 }}
            transition={{ delay: 0.6 }}
          >
            Book Appointment
          </motion.a>
        </div>
      </motion.div>
    </motion.header>
  );
}
