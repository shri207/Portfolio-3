import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const articles = [
  {
    title: 'The Blueprint for Glass Skin',
    category: 'Skincare',
    date: 'October 12, 2026',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71c9?q=80&w=2670&auto=format&fit=crop',
  },
  {
    title: 'Autumn Hair Color Trends by Julian Vance',
    category: 'Hair',
    date: 'September 28, 2026',
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2669&auto=format&fit=crop',
  },
  {
    title: 'Bridal Prep: 6 Months to the Altar',
    category: 'Editorial',
    date: 'September 10, 2026',
    image: 'https://images.unsplash.com/photo-1542037104857-ffcb36dd5694?q=80&w=2669&auto=format&fit=crop',
  }
];

export default function Journal() {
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
            <p className="text-[10px] uppercase tracking-[0.4em] font-semibold text-champagne mb-4">Editorial</p>
            <h2 className="font-serif text-[40px] md:text-[60px] text-matte-black italic tracking-tighter">The Journal</h2>
          </div>
          <a href="#" className="border-b border-matte-black/20 pb-1 text-[10px] uppercase tracking-[0.2em] font-medium text-matte-black hover:text-champagne hover:border-champagne transition-colors pb-2">
            Read All Articles
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={article.title}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="relative overflow-hidden aspect-[4/5] lg:aspect-square mb-6">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
              </div>
              <div className="flex justify-between items-start mb-3 pt-4">
                <p className="text-[9px] uppercase tracking-[0.2em] font-semibold text-champagne">{article.category}</p>
                <p className="text-[9px] text-matte-black/40 font-light">{article.date}</p>
              </div>
              <h3 className="font-serif text-2xl text-matte-black mb-4 group-hover:text-champagne transition-colors italic">{article.title}</h3>
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-matte-black/80 font-medium">
                Read Article <ArrowRight className="w-3 h-3 transform group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
