import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax & Dark Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2874&auto=format&fit=crop")',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-warm-beige/90 to-ivory/80"></div>
      </div>

      <div className="relative z-10 text-center px-4 pt-20 max-w-5xl mx-auto flex flex-col items-center">
        
        <motion.div 
          className="uppercase text-[10px] tracking-[0.4em] font-semibold text-champagne mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          The Editorial Edition
        </motion.div>

        <motion.h1 
          className="font-serif text-[60px] md:text-[90px] lg:text-[110px] text-matte-black leading-[0.9] font-light italic tracking-tighter mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          Beauty <br/>Crafted <br/>
          <span className="not-italic">With Elegance</span>
        </motion.h1>

        <motion.div 
          className="flex items-center space-x-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="hidden sm:block h-[1px] w-12 bg-champagne"></div>
          <p className="text-[10px] leading-relaxed uppercase tracking-widest text-matte-black/60">
            Luxury Hair • Bridal Makeup • Skincare • Spa Rituals
          </p>
          <div className="hidden sm:block h-[1px] w-12 bg-champagne"></div>
        </motion.div>

        <motion.div 
          className="flex flex-col sm:flex-row items-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a 
            href="#book" 
            className="px-8 py-3.5 bg-matte-black text-ivory uppercase tracking-[0.2em] text-[10px] font-medium hover:bg-champagne transition-colors duration-300"
          >
            Book Appointment
          </a>
          <a 
            href="#about" 
            className="px-8 py-3.5 border border-matte-black/20 text-matte-black uppercase tracking-[0.2em] text-[10px] hover:bg-matte-black hover:text-ivory transition-colors duration-300"
          >
            Discover More
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <div className="w-[1px] h-16 bg-matte-black/20 overflow-hidden relative">
          <motion.div 
            className="w-full bg-matte-black absolute top-0 left-0"
            style={{ height: '50%' }}
            animate={{ y: [0, 64] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
