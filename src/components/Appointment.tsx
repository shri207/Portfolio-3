import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export default function Appointment() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <section id="book" className="py-24 lg:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        
        {/* Left Side: Context / Image */}
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
           className="flex flex-col justify-center"
        >
          <div className="border-b border-matte-black/5 pb-10 mb-10">
            <p className="text-[10px] uppercase tracking-[0.4em] font-semibold text-champagne mb-4">Reservation</p>
            <h2 className="font-serif text-[40px] md:text-[60px] text-matte-black mb-6 leading-[1] italic tracking-tighter">
              Curate Your <br/>
              <span className="not-italic">Experience</span>
            </h2>
            <p className="text-matte-black/70 font-light text-sm">
              Secure your private appointment with our artisans. 
              Please allow up to 24 hours for confirmation from our concierge team.
            </p>
          </div>
          
          <div className="relative h-64 sm:h-80 w-full overflow-hidden">
             <img 
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200&auto=format&fit=crop" 
              alt="Salon details" 
              className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-1000"
             />
          </div>
        </motion.div>

        {/* Right Side: Form */}
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1, delay: 0.2 }}
           className="bg-white p-8 sm:p-12 shadow-2xl shadow-matte-black/5 relative overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form 
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] uppercase tracking-[0.2em] font-semibold text-matte-black/60">Name</label>
                    <input required type="text" className="border-b border-matte-black/10 pb-2 focus:border-champagne focus:outline-none transition-colors bg-transparent pt-1 text-sm font-light text-matte-black" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] uppercase tracking-[0.2em] font-semibold text-matte-black/60">Phone Number</label>
                    <input required type="tel" className="border-b border-matte-black/10 pb-2 focus:border-champagne focus:outline-none transition-colors bg-transparent pt-1 text-sm font-light text-matte-black" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[9px] uppercase tracking-[0.2em] font-semibold text-matte-black/60">Email Address</label>
                  <input required type="email" className="border-b border-matte-black/10 pb-2 focus:border-champagne focus:outline-none transition-colors bg-transparent pt-1 text-sm font-light text-matte-black" />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[9px] uppercase tracking-[0.2em] font-semibold text-matte-black/60">Service Requested</label>
                  <select required className="border-b border-matte-black/10 pb-2 focus:border-champagne focus:outline-none transition-colors bg-white pt-1 text-sm font-light text-matte-black appearance-none cursor-pointer">
                    <option value="" disabled selected>Select an experience...</option>
                    <option value="hair-styling">Hair Styling</option>
                    <option value="hair-coloring">Hair Coloring</option>
                    <option value="bridal">Bridal Makeup</option>
                    <option value="facial">Spa Facial</option>
                    <option value="massage">Full Body Spa</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] uppercase tracking-[0.2em] font-semibold text-matte-black/60">Preferred Date</label>
                    <input required type="date" className="border-b border-matte-black/10 pb-2 focus:border-champagne focus:outline-none transition-colors bg-transparent pt-1 text-sm font-light text-matte-black" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] uppercase tracking-[0.2em] font-semibold text-matte-black/60">Preferred Time</label>
                    <input required type="time" className="border-b border-matte-black/10 pb-2 focus:border-champagne focus:outline-none transition-colors bg-transparent pt-1 text-sm font-light text-matte-black" />
                  </div>
                </div>

                <div className="flex flex-col gap-2 mt-4">
                  <label className="text-[9px] uppercase tracking-[0.2em] font-semibold text-matte-black/60">Message (Optional)</label>
                  <textarea rows={3} className="border-b border-matte-black/10 pb-2 focus:border-champagne focus:outline-none transition-colors bg-transparent pt-1 resize-none text-sm font-light text-matte-black"></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full mt-8 py-4 bg-matte-black text-ivory uppercase tracking-[0.2em] text-[10px] font-medium hover:bg-champagne hover:text-matte-black transition-colors duration-300"
                >
                  Reserve Your Experience
                </button>
              </motion.form>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-20 h-20 bg-champagne/10 rounded-full flex items-center justify-center mb-8">
                  <svg className="w-10 h-10 text-champagne" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-4xl text-matte-black mb-4">Reservation Requested</h3>
                <p className="text-matte-black/60 font-light mb-8 max-w-sm">
                  Your appointment request has been received. Our concierge will contact you shortly to confirm the details.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-sm uppercase tracking-widest border-b border-matte-black pb-1 hover:text-champagne hover:border-champagne transition-colors"
                >
                  Make another booking
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
