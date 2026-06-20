import { motion } from 'motion/react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-40 bg-matte-black text-ivory relative overflow-hidden">
      {/* Decorative large quotes */}
      <div className="absolute top-10 left-10 md:top-20 md:left-20 opacity-[0.03] text-[20rem] font-serif leading-none select-none pointer-events-none">
        "
      </div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 py-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
        >
          <div className="flex justify-center gap-2 mb-10 text-champagne opacity-60">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg key={star} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))}
          </div>

          <p className="font-serif text-3xl md:text-5xl leading-snug mb-12 italic tracking-tight font-light">
            "An absolute masterpiece of an experience. The attention to detail, 
            the serene environment, and the transformative skill of the artisans 
            make Atelier Beauté the only sanctuary I trust."
          </p>

          <div className="flex items-center justify-center gap-6 border-t border-ivory/10 pt-10">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop" 
              alt="Isabella Montgomery" 
              className="w-16 h-16 rounded-full object-cover grayscale"
            />
            <div className="text-left space-y-1">
              <h4 className="font-serif text-xl tracking-wide italic">Isabella Montgomery</h4>
              <p className="text-[9px] uppercase tracking-[0.2em] font-medium text-ivory/50">Vogue Editor-at-Large</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
