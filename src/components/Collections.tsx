import { motion } from 'motion/react';

const collections = [
  {
    title: 'Bridal Collection',
    image: 'https://images.unsplash.com/photo-1596450514735-111a2fe02935?q=80&w=2000&auto=format&fit=crop',
    desc: 'Bespoke hair and makeup rituals for the modern bride.'
  },
  {
    title: 'Luxury Hair Experience',
    image: 'https://images.unsplash.com/photo-1521590832167-7bfc1748b565?q=80&w=2000&auto=format&fit=crop',
    desc: 'Transformative cuts and deep restorative treatments.'
  },
  {
    title: 'Glow Therapy',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2000&auto=format&fit=crop',
    desc: 'Advanced facials to awaken your natural radiance.'
  },
  {
    title: 'Royal Spa Package',
    image: 'https://images.unsplash.com/photo-1608280731043-34502cea2ea8?q=80&w=2000&auto=format&fit=crop',
    desc: 'A full day of immersive, head-to-toe relaxation.'
  }
];

export default function Collections() {
  return (
    <section className="py-24 lg:py-32 bg-matte-black text-ivory border-y border-ivory/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-[10px] uppercase tracking-[0.4em] font-semibold text-champagne mb-4">Curated</div>
          <h2 className="font-serif text-[40px] md:text-[60px] leading-[1] italic tracking-tighter mb-8">Signature Collections</h2>
          <div className="w-12 h-[1px] bg-ivory/20 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {collections.map((item, index) => (
            <motion.div
              key={item.title}
              className="group relative overflow-hidden aspect-[4/3] sm:aspect-[16/9] md:aspect-[4/5] lg:aspect-[16/10] cursor-pointer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[1.5s] ease-out opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black/90 via-matte-black/20 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 p-8 lg:p-12 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-champagne mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">Collection</div>
                <h3 className="font-serif text-3xl md:text-4xl text-ivory mb-3 italic tracking-tight">{item.title}</h3>
                <p className="text-ivory/70 font-light text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
