import { motion } from 'motion/react';
import { useState } from 'react';

const categories = ['All', 'Hair', 'Bridal', 'Makeup', 'Spa', 'Nails'];

const galleryItems = [
  { id: 1, category: 'Hair', image: 'https://images.unsplash.com/photo-1595476108010-b4d1f10db5e1?q=80&w=1400&auto=format&fit=crop', height: 'h-[400px]' },
  { id: 2, category: 'Bridal', image: 'https://images.unsplash.com/photo-1511216113906-8f56bbce1354?q=80&w=1400&auto=format&fit=crop', height: 'h-[600px]' },
  { id: 3, category: 'Makeup', image: 'https://images.unsplash.com/photo-1512496015851-a1cbf2755122?q=80&w=1400&auto=format&fit=crop', height: 'h-[450px]' },
  { id: 4, category: 'Spa', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1400&auto=format&fit=crop', height: 'h-[500px]' },
  { id: 5, category: 'Nails', image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1400&auto=format&fit=crop', height: 'h-[400px]' },
  { id: 6, category: 'Hair', image: 'https://images.unsplash.com/photo-1600948836101-f9ff5f5ea6c4?q=80&w=1400&auto=format&fit=crop', height: 'h-[550px]' },
  { id: 7, category: 'Bridal', image: 'https://images.unsplash.com/photo-1542037104857-ffcb36dd5694?q=80&w=1400&auto=format&fit=crop', height: 'h-[400px]' },
  { id: 8, category: 'Makeup', image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1400&auto=format&fit=crop', height: 'h-[600px]' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 border-b border-matte-black/5 pb-12">
          <motion.h2 
            className="font-serif text-[40px] md:text-[60px] text-matte-black italic tracking-tighter mb-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            The Gallery
          </motion.h2>

          <motion.div 
            className="flex flex-wrap justify-center gap-6 lg:gap-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[10px] uppercase tracking-[0.2em] font-medium transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'text-matte-black border-b border-matte-black pb-1' 
                    : 'text-matte-black/40 hover:text-matte-black pb-1'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Masonry-like Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              className={`relative overflow-hidden group w-full ${item.height} inline-block mb-6`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              layout
            >
              <img 
                src={item.image} 
                alt={item.category} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-matte-black/opacity-0 group-hover:bg-matte-black/30 transition-colors duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                 <span className="text-ivory font-serif text-2xl drop-shadow-md">
                   {item.category}
                 </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
