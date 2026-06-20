import { motion } from 'motion/react';

export default function Showcase() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1616394584738-fc6e612e71c9?q=80&w=2670&auto=format&fit=crop")',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-matte-black/50 z-10 transition-colors duration-300"></div>
      </div>

      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <motion.p 
          className="text-[10px] uppercase tracking-[0.4em] font-semibold text-champagne mb-6 inline-block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Signature Experience
        </motion.p>
        
        <motion.h2 
          className="font-serif text-[40px] md:text-[70px] text-ivory leading-[1] italic tracking-tighter mb-10 text-shadow-md"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          "Elegance is the only beauty that never fades."
        </motion.h2>

        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1, delay: 0.8 }}
        >
           <a 
            href="#gallery" 
            className="px-8 py-3 bg-ivory text-matte-black uppercase tracking-[0.2em] text-[10px] font-medium hover:bg-champagne hover:text-ivory transition-colors duration-300"
          >
            View The Gallery
          </a>
        </motion.div>
      </div>
    </section>
  );
}
