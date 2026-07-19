import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import iceCreamSundaeImg from "../assets/images/ice_cream_sundae_chocolate_sprinkles_1784459921938.jpg";
import coneCaramelImg from "../assets/images/cone_caramel_1784455046998.jpg";
import conePistachioImg from "../assets/images/cone_pistachio_1784455033809.jpg";

const IMAGES = [
  iceCreamSundaeImg,
  coneCaramelImg,
  conePistachioImg
];

function GalleryItem({ src, index }: { src: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  return (
    <motion.div
      ref={ref}
      style={{ y, scale }}
      className={`relative aspect-[3/4] overflow-hidden rounded-sm group bg-espresso/20 ${
        index % 2 === 0 ? "lg:mt-32" : "lg:-mt-32"
      }`}
    >
      <motion.img
        src={src}
        alt={`Stillness Study ${index + 1}`}
        className="w-full h-full object-cover grayscale-[0.2] contrast-[1.15] brightness-[0.95] sepia-[0.1] group-hover:grayscale-0 group-hover:sepia-0 group-hover:scale-105 transition-all duration-[3000ms] ease-out"
      />
      <div className="absolute inset-0 bg-espresso/40 group-hover:bg-transparent transition-colors duration-2000" />
      
      {/* Editorial detail */}
      <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
        <span className="editorial-caption text-[10px] tracking-[0.4em] text-cream/60">Stillness Study {index + 1}</span>
      </div>
    </motion.div>
  );
}

export default function Room2() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen bg-espresso py-[var(--spacing-fluid-xl)] px-[var(--spacing-fluid-md)] overflow-hidden">
      <motion.div style={{ opacity }} className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          <div className="lg:col-span-5 space-y-12 mb-20 lg:mb-0">
            <div className="space-y-6">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 0.4, x: 0 }}
                className="editorial-caption block uppercase tracking-[0.5em] font-secondary text-caramel"
              >
                Vol. 02: Physics
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
                className="editorial-heading !text-[clamp(3rem,6vw,6rem)] leading-none"
              >
                The Science<br />of Stillness.
              </motion.h2>
            </div>
            
            <p className="editorial-body text-cream/40 max-w-sm leading-relaxed">
              We capture the precise moment between form and flow. A quiet meditation on the physics of patience and the ephemeral beauty of the temporary.
            </p>

            <div className="flex items-center gap-6 pt-8">
              <div className="w-12 h-[1px] bg-caramel/40" />
              <span className="editorial-caption text-[10px] tracking-[0.6em] text-caramel/60 uppercase">Leeds Studio Archives</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-8 lg:gap-16">
            {IMAGES.slice(0, 2).map((src, i) => (
              <GalleryItem key={i} src={src} index={i} />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Ambient background text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -rotate-90 opacity-[0.02] pointer-events-none select-none">
        <span className="text-[20vh] font-display whitespace-nowrap tracking-tighter">MOLECULAR MELT</span>
      </div>
    </section>
  );
}
