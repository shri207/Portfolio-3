import { motion } from 'motion/react';

export default function EditorialSplit() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left: Image */}
          <motion.div 
            className="relative h-[120vw] sm:h-[80vw] lg:h-[800px] w-full overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute inset-0 bg-matte-black/5 z-10 mix-blend-multiply transition-colors duration-300"></div>
            <img 
              src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2669&auto=format&fit=crop" 
              alt="Luxury salon experience" 
              className="object-cover w-full h-full"
            />
          </motion.div>

          {/* Right: Text */}
          <motion.div 
            className="flex flex-col justify-center"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl lg:text-[60px] text-matte-black leading-[1] italic tracking-tighter mb-8">
              Where Art Meets Beauty
            </h2>
            
            <div className="space-y-6 text-matte-black/70 font-light leading-loose text-sm">
              <p>
                At Atelier Beauté, we believe that true beauty is an art form. 
                Our luxury salon is a sanctuary where exquisite craftsmanship 
                meets premium skincare and hair treatments.
              </p>
              <p>
                Established by award-winning stylists, our space is designed 
                to provide an unmatched editorial-style experience. Every detail, 
                from our bespoke treatments to the tranquil ambiance, is curated 
                to elevate your natural elegance.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-y-6 border-t border-matte-black/5 pt-8">
              <div>
                <p className="font-serif text-3xl text-matte-black mb-1">12+</p>
                <p className="text-[9px] uppercase tracking-[0.2em] font-semibold text-matte-black/50">Years Exp</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-matte-black mb-1">5k+</p>
                <p className="text-[9px] uppercase tracking-[0.2em] font-semibold text-matte-black/50">Clients</p>
              </div>
            </div>

            <div className="mt-12">
              <a href="#about-more" className="inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-medium text-matte-black group hover:text-champagne transition-colors duration-300">
                <span>Read Our Story</span>
                <span className="w-8 h-[1px] bg-matte-black group-hover:bg-champagne group-hover:w-12 transition-all duration-300"></span>
              </a>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
