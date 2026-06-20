import { motion } from 'motion/react';
import { Instagram, MapPin, Phone, Mail } from 'lucide-react';

export default function FooterContact() {
  return (
    <>
      {/* Contact & Map Section */}
      <section id="contact" className="py-24 lg:py-32 bg-matte-black text-ivory">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Context */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="border-b border-ivory/10 pb-10 mb-10">
                <p className="text-[10px] uppercase tracking-[0.4em] font-semibold text-champagne mb-4">Location</p>
                <h2 className="font-serif text-[40px] md:text-[60px] italic tracking-tighter">The Atelier</h2>
              </div>
              
              <div className="space-y-8 font-light text-ivory/70 text-sm">
                <div className="flex gap-4 items-start">
                  <MapPin className="w-6 h-6 mt-1 text-champagne shrink-0" />
                  <div>
                    <p className="font-medium text-ivory mb-1">Flagship Studio</p>
                    <p>124 Avenue Montaigne<br/>Paris, France 75008</p>
                  </div>
                </div>
                
                <div className="flex gap-4 items-start">
                  <Phone className="w-6 h-6 mt-1 text-champagne shrink-0" />
                  <div>
                    <p className="font-medium text-ivory mb-1">Concierge</p>
                    <p>+33 1 40 50 60 70</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <Mail className="w-6 h-6 mt-1 text-champagne shrink-0" />
                  <div>
                    <p className="font-medium text-ivory mb-1">Inquiries</p>
                    <p>concierge@atelierbeaute.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-ivory/10">
                <p className="font-serif text-2xl mb-6 italic tracking-tight">Business Hours</p>
                <div className="grid grid-cols-2 max-w-sm gap-y-3 text-ivory/60 font-light text-xs">
                  <span>Tuesday - Friday</span>
                  <span className="text-right">10:00 - 20:00</span>
                  <span>Saturday</span>
                  <span className="text-right">09:00 - 18:00</span>
                  <span>Sunday - Monday</span>
                  <span className="text-right">Closed</span>
                </div>
              </div>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div
              className="w-full h-[400px] lg:h-full min-h-[400px] bg-ivory/5 relative overflow-hidden"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1524311583161-540134bd91b7?q=80&w=2670&auto=format&fit=crop" 
                alt="Map area" 
                className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 border border-ivory/20 pointer-events-none"></div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-matte-black text-ivory border-t border-ivory/10 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
            
            <div className="lg:col-span-2">
              <h3 className="font-serif text-[28px] tracking-widest uppercase mb-6 italic">Atelier Beauté</h3>
              <p className="text-ivory/50 font-light max-w-md mb-8 text-xs leading-loose text-balance">
                A sanctuary where exquisite craftsmanship meets premium skincare and hair treatments. Join our inner circle for exclusive editorial updates.
              </p>
              <form className="flex border-b border-ivory/20 pb-2 max-w-sm" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-transparent border-none outline-none flex-1 font-light text-xs text-ivory placeholder-ivory/30"
                />
                <button type="submit" className="text-[9px] uppercase tracking-[0.2em] text-champagne hover:text-ivory transition-colors">
                  Subscribe
                </button>
              </form>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] font-medium mb-6 text-champagne">Explore</p>
              <ul className="space-y-4 text-ivory/50 font-light text-xs">
                <li><a href="#home" className="hover:text-champagne transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-champagne transition-colors">Our Story</a></li>
                <li><a href="#services" className="hover:text-champagne transition-colors">Services</a></li>
                <li><a href="#gallery" className="hover:text-champagne transition-colors">The Gallery</a></li>
                <li><a href="#pricing" className="hover:text-champagne transition-colors">Investment</a></li>
              </ul>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] font-medium mb-6 text-champagne">Social</p>
              <ul className="space-y-4 text-ivory/50 font-light text-xs">
                <li><a href="#" className="hover:text-champagne transition-colors flex items-center gap-2"><Instagram className="w-4 h-4"/> Instagram</a></li>
                <li><a href="#" className="hover:text-champagne transition-colors">Pinterest</a></li>
                <li><a href="#" className="hover:text-champagne transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-champagne transition-colors">Vogue Mention</a></li>
              </ul>
            </div>

          </div>

          <div className="border-t border-ivory/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] uppercase tracking-[0.2em] text-ivory/30 font-light">
            <p>&copy; {new Date().getFullYear()} Atelier Beauté. All Rights Reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-ivory transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-ivory transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
