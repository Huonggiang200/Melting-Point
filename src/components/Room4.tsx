import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import macroMeltImg from "../assets/images/macro_melt_1784449781754.jpg";
import heroIceCreamImg from "../assets/images/hero_ice_cream_1784449767484.jpg";
import conePistachioImg from "../assets/images/cone_pistachio_1784455033809.jpg";

const CHAPTERS = [
  {
    title: "The Sourcing",
    desc: "Traveling to the edge of the map for the rarest botanicals.",
    image: macroMeltImg,
    origin: "Madagascar"
  },
  {
    title: "The Infusion",
    desc: "48 hours of slow-cold steeping to extract the soul of the ingredient.",
    image: heroIceCreamImg,
    origin: "The Lab"
  },
  {
    title: "The Crystallization",
    desc: "Precision cooling at molecular speeds to ensure silk-like texture.",
    image: conePistachioImg,
    origin: "Sub-Zero"
  }
];

export default function Room4() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.6%"]);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-espresso">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        
        {/* Background Ambient Text */}
        <div className="absolute top-1/4 left-10 opacity-[0.03] select-none pointer-events-none">
          <span className="text-[30vh] font-display whitespace-nowrap">PROCESS</span>
        </div>

        <motion.div style={{ x: shouldReduceMotion ? 0 : x }} className="flex h-full w-[300%] items-center px-[10vw]">
          {CHAPTERS.map((chapter, i) => (
            <div key={i} className="w-screen h-full flex items-center justify-center px-12 md:px-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center max-w-7xl w-full">
                
                <div className="lg:col-span-7 relative aspect-video overflow-hidden rounded-sm bg-cream/5 shadow-2xl">
                  <motion.img 
                    initial={{ scale: 1.2, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 2, ease: [0.19, 1, 0.22, 1] }}
                    src={chapter.image} 
                    alt={chapter.title}
                    className="w-full h-full object-cover grayscale-[0.2] contrast-125"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-espresso/40 to-transparent" />
                </div>

                <div className="lg:col-span-5 space-y-10">
                  <div className="space-y-4">
                    <span className="editorial-caption text-caramel opacity-60 block uppercase tracking-[0.4em] font-secondary">
                      Chapter 0{i + 1}
                    </span>
                    <h3 className="editorial-heading !text-[clamp(3rem,5vw,5rem)]">
                      {chapter.title}
                    </h3>
                  </div>
                  
                  <p className="editorial-body text-cream/40 max-w-md leading-relaxed">
                    {chapter.desc}
                  </p>

                  <div className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-[1px] bg-caramel/30" />
                      <span className="editorial-caption text-[10px] tracking-[0.4em] uppercase text-caramel/40">
                        Location: {chapter.origin}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Progress indicator */}
        <div className="absolute bottom-20 left-[10vw] right-[10vw] h-[1px] bg-cream/10">
          <motion.div 
            style={{ scaleX: scrollYProgress, originX: 0 }}
            className="h-full bg-caramel w-full"
          />
        </div>
      </div>
    </section>
  );
}
