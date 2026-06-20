import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Hair Styling',
    description: 'Bespoke cuts and luxury blowouts for every occasion.',
    price: 'From $120',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f10db5e1?q=80&w=2574&auto=format&fit=crop',
    marginTop: 'mt-0',
  },
  {
    title: 'Hair Coloring',
    description: 'Balayage, gloss, and transformative color treatments.',
    price: 'From $250',
    image: 'https://images.unsplash.com/photo-1600948836101-f9ff5f5ea6c4?q=80&w=2680&auto=format&fit=crop',
    marginTop: 'lg:mt-32',
  },
  {
    title: 'Bridal Makeup',
    description: 'Flawless editorial makeup for your most important day.',
    price: 'From $350',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=2671&auto=format&fit=crop',
    marginTop: 'mt-0',
  },
  {
    title: 'Facial Therapy',
    description: 'Rejuvenating treatments using premium organic skincare.',
    price: 'From $180',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2670&auto=format&fit=crop',
    marginTop: 'lg:mt-32',
  },
  {
    title: 'Spa Treatments',
    description: 'Deep tissue massages and full-body relaxation rituals.',
    price: 'From $200',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2670&auto=format&fit=crop',
    marginTop: 'mt-0',
  },
  {
    title: 'Nail Art',
    description: 'Elegant manicures with high-end non-toxic polishes.',
    price: 'From $80',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?q=80&w=2669&auto=format&fit=crop',
    marginTop: 'lg:mt-32',
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-warm-beige">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-20 text-center border-b border-matte-black/5 pb-12">
          <motion.h2 
            className="font-serif text-[40px] md:text-[50px] text-matte-black italic tracking-tighter mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            Featured Services
          </motion.h2>
          <motion.p 
            className="text-matte-black/70 font-light text-sm max-w-2xl mx-auto leading-loose"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Experience our curated selection of luxury treatments, 
            designed to rejuvenate and elevate your natural beauty.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-8 gap-y-16 lg:gap-y-8">
          {services.map((service, index) => (
            <motion.div 
              key={service.title} 
              className={`group flex flex-col ${service.marginTop}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <div className="relative overflow-hidden mb-6 aspect-[4/5] w-full">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-matte-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="flex justify-between items-start pt-4 border-t border-transparent group-hover:border-matte-black/10 transition-colors duration-500">
                <div className="space-y-1">
                  <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-champagne mb-2">{service.title}</div>
                  <p className="text-matte-black/60 font-light text-xs leading-relaxed max-w-xs">{service.description}</p>
                  <div className="text-[10px] font-medium tracking-widest uppercase pt-2">{service.price}</div>
                </div>
                <button className="w-10 h-10 border border-matte-black/20 flex items-center justify-center group-hover:bg-matte-black group-hover:text-ivory group-hover:border-matte-black transition-colors duration-300">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
