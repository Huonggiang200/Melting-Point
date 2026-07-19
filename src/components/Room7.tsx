import { motion } from "motion/react";
import heroIceCreamImg from "../assets/images/hero_ice_cream_1784449767484.jpg";
import macroMeltImg from "../assets/images/macro_melt_1784449781754.jpg";
import flavorPistachioImg from "../assets/images/flavor_pistachio_1784449793757.jpg";
import flavorCaramelImg from "../assets/images/flavor_caramel_1784449803763.jpg";
import flavorStrawberryImg from "../assets/images/flavor_strawberry_1784449815122.jpg";
import polaroidMemoriesImg from "../assets/images/polaroid_memories_1784449826640.jpg";

const IMAGES = [
  heroIceCreamImg,
  macroMeltImg,
  flavorPistachioImg,
  flavorCaramelImg,
  flavorStrawberryImg,
  polaroidMemoriesImg,
];

export default function Room7() {
  return (
    <section className="relative min-h-[70vh] w-full bg-espresso flex items-center overflow-hidden border-t border-cream/5 py-[var(--spacing-fluid-xl)]">
      <div className="absolute top-[var(--spacing-fluid-lg)] left-[var(--spacing-fluid-md)] z-20 pointer-events-none">
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 0.3, x: 0 }}
          className="editorial-caption block uppercase tracking-[0.5em] font-secondary text-caramel mb-4"
        >
          Vol. 07: Collected Moments
        </motion.span>
        <motion.h3 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
          className="editorial-heading !text-[clamp(2.5rem,5vw,5rem)] leading-none"
        >
          Glimpses of joy.
        </motion.h3>
      </div>

      <div className="flex w-fit h-full pt-32 lg:pt-40">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 lg:gap-20 px-10"
        >
          {[...IMAGES, ...IMAGES].map((src, i) => (
            <motion.div
              key={i}
              whileHover={{ 
                scale: 1.01, 
                filter: "grayscale(0) contrast(1.1)",
                transition: { duration: 1.5, ease: [0.19, 1, 0.22, 1] }
              }}
              className="relative w-[300px] md:w-[500px] lg:w-[700px] aspect-[4/5] overflow-hidden grayscale contrast-110 transition-all duration-[2000ms] rounded-sm bg-cream/[0.02] shadow-[0_50px_100px_rgba(0,0,0,0.4)]"
            >
              <img src={src} alt={`Gallery ${i}`} className="w-full h-full object-cover opacity-40 hover:opacity-100 transition-opacity duration-[2000ms]" />
              <div className="absolute inset-0 bg-espresso/20 mix-blend-multiply pointer-events-none" />
              
              {/* Subtle edge lighting */}
              <div className="absolute inset-0 border border-cream/5 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Cinematic Vignette */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-espresso pointer-events-none z-10 opacity-60" />
      <div className="absolute left-0 top-0 h-full w-40 bg-linear-to-r from-espresso to-transparent z-10" />
      <div className="absolute right-0 top-0 h-full w-40 bg-linear-to-l from-espresso to-transparent z-10" />
    </section>
  );
}
