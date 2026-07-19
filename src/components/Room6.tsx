import { motion } from "motion/react";
import vintagePostcardImg from "../assets/images/vintage_postcard_1784449836561.jpg";

export default function Room6() {
  return (
    <section className="relative min-h-screen w-full bg-espresso py-[var(--spacing-fluid-xl)] flex items-center justify-center overflow-hidden border-t border-cream/5">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 0.4, y: 0 }}
            className="editorial-caption block uppercase tracking-[0.5em] font-secondary text-caramel mb-4"
          >
            Vol. 06: Sanctuary
          </motion.span>
          <motion.h3 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="editorial-heading !text-[clamp(3.5rem,6vw,6rem)]"
          >
            Find our Studio.
          </motion.h3>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.8, ease: [0.19, 1, 0.22, 1] }}
          className="relative aspect-[16/10] max-w-4xl mx-auto bg-espresso p-8 md:p-16 shadow-[0_50px_100px_rgba(0,0,0,0.6)] border border-cream/5 rounded-sm overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 h-full gap-12 lg:gap-20 items-center">
            
            {/* Map Side (Cinematic representation) */}
            <div className="md:col-span-7 relative h-full bg-cream/5 rounded-sm overflow-hidden border border-cream/5 group">
               <img 
                 src={vintagePostcardImg} 
                 alt="Leeds Map"
                 className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-60 transition-all duration-[3000ms]"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                 <motion.div 
                   animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
                   transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                   className="w-8 h-8 bg-caramel/20 rounded-full blur-xl"
                 />
                 <div className="w-2 h-2 bg-caramel rounded-full absolute shadow-[0_0_20px_rgba(193,155,118,0.8)]" />
               </div>
            </div>

            {/* Info Side */}
            <div className="md:col-span-5 flex flex-col justify-center space-y-10">
              <div className="space-y-4">
                <p className="editorial-caption text-[10px] tracking-[0.3em] uppercase text-caramel/60 font-secondary">Archive Location</p>
                <p className="editorial-body text-xl text-cream/80 leading-relaxed font-display italic">
                  Leeds Corn Exchange,<br/>Call Lane, Leeds LS1 7BR
                </p>
              </div>

              <div className="space-y-6">
                <p className="editorial-caption text-[10px] tracking-[0.3em] uppercase text-caramel/60 font-secondary">Operating Hours</p>
                <div className="grid grid-cols-2 gap-8 text-sm font-secondary">
                  <div className="space-y-1">
                    <p className="text-cream/30 uppercase tracking-widest text-[9px]">Weekdays</p>
                    <p className="text-cream/70 tracking-widest italic">11:00 – 18:00</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-cream/30 uppercase tracking-widest text-[9px]">Sundays</p>
                    <p className="text-cream/70 tracking-widest italic">11:00 – 16:30</p>
                  </div>
                </div>
              </div>

              <div className="pt-12 border-t border-cream/5 text-sm text-cream/20 font-secondary tracking-wide leading-relaxed italic">
                "Smallest shop in the city, biggest hearts in the room."
              </div>
            </div>
          </div>

          {/* Postcard Stamp Detail */}
          <div className="absolute top-8 right-8 w-16 h-20 border border-cream/10 flex items-center justify-center opacity-20 rotate-12 select-none">
            <span className="text-[8px] font-secondary text-cream text-center tracking-widest leading-tight">MELTING<br/>POINT<br/>2024</span>
          </div>
        </motion.div>
      </div>

      {/* Decorative background element */}
      <div className="absolute -top-1/4 -right-1/4 w-[80vw] h-[80vw] bg-caramel/5 blur-[150px] rounded-full pointer-events-none" />
    </section>
  );
}
