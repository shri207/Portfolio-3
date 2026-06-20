import { motion } from 'motion/react';
import { Instagram, Twitter } from 'lucide-react';

const team = [
  {
    name: 'Elena Rostova',
    role: 'Master Stylist & Founder',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1400&auto=format&fit=crop',
    experience: '15 Years',
  },
  {
    name: 'Julian Vance',
    role: 'Lead Colorist',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1400&auto=format&fit=crop',
    experience: '10 Years',
  },
  {
    name: 'Sophie Laurent',
    role: 'Bridal Makeup Artist',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1400&auto=format&fit=crop',
    experience: '8 Years',
  },
  {
    name: 'Maya Lin',
    role: 'Aesthetician',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1400&auto=format&fit=crop',
    experience: '12 Years',
  }
];

export default function Team() {
  return (
    <section className="py-24 lg:py-32 bg-warm-beige">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-matte-black/5 pb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] font-semibold text-champagne mb-4">Our Artisans</p>
            <h2 className="font-serif text-[40px] md:text-[60px] text-matte-black italic tracking-tighter">The Masters</h2>
          </div>
          <p className="text-matte-black/70 font-light text-sm max-w-sm md:text-right pb-2">
            Meet the award-winning specialists dedicated to perfection and your ultimate beauty transformation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              className="group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-6">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-matte-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-4 right-4 flex gap-3 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <a href="#" className="w-10 h-10 bg-ivory rounded-full flex items-center justify-center text-matte-black hover:bg-champagne hover:text-white transition-colors">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-ivory rounded-full flex items-center justify-center text-matte-black hover:bg-champagne hover:text-white transition-colors delay-75">
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <div className="text-center pt-2">
                <h3 className="font-serif text-2xl text-matte-black mb-1 italic">{member.name}</h3>
                <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-matte-black/60 mb-1">{member.role}</p>
                <p className="text-[10px] text-matte-black/40 font-light">{member.experience} EXP</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
