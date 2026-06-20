import { motion } from 'motion/react';

const packages = [
  {
    name: 'Essential',
    price: '$150',
    description: 'Perfect for regular maintenance and essential care.',
    features: ['Signature Haircut', 'Deep Conditioning', 'Basic Manicure', 'Complimentary Beverage']
  },
  {
    name: 'Signature',
    price: '$350',
    description: 'Our most popular transformative beauty experience.',
    features: ['Custom Color & Cut', 'Luxury Blowout', 'Glow Facial Therapy', 'Premium Champagne'],
    highlighted: true
  },
  {
    name: 'Royal',
    price: '$650',
    description: 'The ultimate day of luxury and relaxation.',
    features: ['Bridal/Event Styling', 'Full Body Massage', 'Advanced Facial', 'Private Suite Access']
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div 
          className="text-center mb-16 border-b border-matte-black/5 pb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[10px] uppercase tracking-[0.4em] font-semibold text-champagne mb-4">Investment</p>
          <h2 className="font-serif text-[40px] md:text-[60px] text-matte-black italic tracking-tighter">Curated Packages</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              className={`relative p-10 lg:p-12 border transition-all duration-500 ${
                pkg.highlighted 
                  ? 'border-champagne bg-champagne/5 transform md:-translate-y-4 shadow-lg shadow-champagne/10' 
                  : 'border-matte-black/10 hover:border-matte-black/30 bg-white'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {pkg.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-champagne text-matte-black px-4 py-1.5 text-[9px] uppercase tracking-[0.2em] font-bold">
                  Most Popular
                </div>
              )}
              
              <h3 className="font-serif text-3xl text-matte-black mb-2 italic tracking-tight">{pkg.name}</h3>
              <p className="text-matte-black/60 font-light text-xs mb-8 h-8">{pkg.description}</p>
              
              <div className="font-serif text-[40px] text-matte-black mb-8 border-b border-matte-black/5 pb-8">
                {pkg.price}
              </div>

              <ul className="space-y-4 mb-10">
                {pkg.features.map(feature => (
                  <li key={feature} className="flex items-center gap-3 text-matte-black/70 font-light text-xs">
                    <span className={`w-1 h-1 ${pkg.highlighted ? 'bg-champagne' : 'bg-matte-black/40'} block`}></span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3.5 text-[10px] uppercase tracking-[0.2em] font-medium transition-colors duration-300 ${
                pkg.highlighted 
                  ? 'bg-matte-black text-ivory hover:bg-champagne hover:text-matte-black' 
                  : 'border border-matte-black/20 text-matte-black hover:border-matte-black'
              }`}>
                Select Package
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
