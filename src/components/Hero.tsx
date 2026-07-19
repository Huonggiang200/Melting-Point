import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import macroMeltImg from "../assets/images/macro_melt_1784449781754.jpg";
import conePistachioImg from "../assets/images/cone_pistachio_1784455033809.jpg";
import coneCaramelImg from "../assets/images/cone_caramel_1784455046998.jpg";
import coneStrawberryImg from "../assets/images/cone_strawberry_1784455059275.jpg";

function IceCreamElement({ 
  src, 
  delay, 
  offsetY, 
  multiplier = 1,
  className = "" 
}: { 
  src: string; 
  delay: number; 
  offsetY: number; 
  multiplier?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ 
        opacity: 1, 
        y: offsetY,
        rotate: shouldReduceMotion ? 0 : [0, 2 * multiplier, -1 * multiplier, 0],
        scale: shouldReduceMotion ? 1 : [1, 1.02, 1]
      }}
      transition={{ 
        y: { duration: 2, delay, ease: [0.19, 1, 0.22, 1] },
        rotate: { duration: 15, repeat: Infinity, ease: "easeInOut", delay },
        scale: { duration: 8, repeat: Infinity, ease: "easeInOut", delay },
        opacity: { duration: 1.5, delay }
      }}
      className={`relative w-[clamp(180px,25vw,320px)] aspect-[2/3] overflow-hidden rounded-full shadow-[0_40px_100px_rgba(0,0,0,0.5)] bg-espresso/20 backdrop-blur-sm ${className}`}
    >
      <motion.img 
        src={src} 
        alt="Artisan Ice Cream" 
        className="w-full h-full object-cover scale-110 grayscale-[0.2] contrast-125"
        animate={{
          filter: ["grayscale(0.3) contrast(1.1)", "grayscale(0) contrast(1.25)", "grayscale(0.3) contrast(1.1)"]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Dynamic highlight/reflection */}
      <motion.div 
        className="absolute inset-0 bg-linear-to-tr from-transparent via-cream/10 to-transparent"
        animate={{
          opacity: [0.2, 0.5, 0.2],
          x: ["-100%", "100%"]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
    </motion.div>
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-[clamp(860px,100svh,1050px)] w-full overflow-hidden bg-espresso flex flex-col pt-[var(--spacing-fluid-sm)] px-[var(--spacing-fluid-sm)] md:px-[var(--spacing-fluid-md)]"
    >
      {/* Layered Background Atmosphere */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Layer 1: Base Gradient */}
        <div className="absolute inset-0 bg-linear-to-b from-espresso via-espresso/95 to-espresso" />
        
        {/* Layer 2: Animated Grain (CSS class) */}
        <div className="grain opacity-[0.05]" />
        
        {/* Layer 4: Volumetric Light Beams */}
        <motion.div 
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[150%] bg-linear-to-br from-cream/5 via-transparent to-transparent rotate-[25deg] blur-[120px]"
        />
        
        {/* Layer 5 & 6: Blurred Reflections & Bokeh */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-caramel/5 rounded-full blur-[150px]"
              style={{
                width: 400 + i * 200,
                height: 400 + i * 200,
                left: i === 0 ? "-10%" : i === 1 ? "60%" : "30%",
                top: i === 0 ? "10%" : i === 1 ? "-5%" : "70%",
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
                y: [0, -20, 0]
              }}
              transition={{
                duration: 15 + i * 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Cinematic Image Backdrop */}
        <motion.div 
          style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "20%"]) }}
          className="absolute inset-0 opacity-15 grayscale contrast-125 scale-110"
        >
          <img 
            src={macroMeltImg} 
            alt="Atmospheric Depth"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>

      {/* Header */}
      <header className="relative w-full flex justify-between items-start z-30 mb-[var(--spacing-fluid-lg)]">
        <div className="flex flex-col gap-1">
          <span className="editorial-caption opacity-40">Exhibit No. 01</span>
          <span className="text-sm tracking-[0.3em] uppercase font-secondary font-medium">Melting Point</span>
        </div>
        <nav className="hidden lg:flex gap-12">
          <span className="nav-link cursor-pointer">I. The Melt</span>
          <span className="nav-link cursor-pointer">II. Gallery</span>
          <span className="nav-link cursor-pointer">III. Process</span>
          <span className="nav-link cursor-pointer">IV. Archive</span>
        </nav>
        <div className="text-right">
          <span className="editorial-caption opacity-40">London Studio</span>
          <p className="text-sm font-secondary tracking-widest uppercase mt-1">EST. 2024</p>
        </div>
      </header>

      {/* Main Content Area: Structured with Flex/Grid */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center text-center">
        <motion.div 
          style={{ y: contentY, opacity }}
          className="w-full max-w-6xl flex flex-col items-center"
        >
          {/* Headline */}
          <div className="overflow-hidden mb-[clamp(60px,8vh,80px)]">
            <motion.h1 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.8, ease: [0.19, 1, 0.22, 1] }}
            >
              Some moments<br />
              <span className="italic opacity-60">deserve</span><br />
              to melt slowly.
            </motion.h1>
          </div>

          {/* Description Paragraph */}
          <div className="overflow-hidden mb-[clamp(40px,5vh,50px)] max-w-2xl">
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="text-cream/60"
            >
              An emotional inquiry into the physics of happiness and the art of slowing down. Crafted for those who seek the extraordinary in the quietest seconds.
            </motion.p>
          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 1.2, ease: [0.19, 1, 0.22, 1] }}
            className="mb-[clamp(80px,12vh,120px)]"
          >
            <button className="btn-primary group w-[416px] h-[74px] -mt-[15px] mb-[34px] flex items-center justify-center">
              <span className="relative z-10">Enter Experience</span>
              <motion.div 
                className="absolute inset-0 bg-cream"
                initial={{ y: "100%" }}
                whileHover={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              />
            </button>
          </motion.div>

          {/* Hero Artwork (Middle Layer) - No Mouse Follow */}
          <div className="relative w-full flex items-center justify-center gap-[var(--spacing-fluid-lg)] pointer-events-none">
            <IceCreamElement 
              src={conePistachioImg} 
              delay={0.2} 
              offsetY={0}
              multiplier={0.5}
            />
            <IceCreamElement 
              src={coneCaramelImg} 
              delay={0.6} 
              offsetY={-60}
              multiplier={0.8}
              className="scale-125 z-10"
            />
            <IceCreamElement 
              src={coneStrawberryImg} 
              delay={1} 
              offsetY={20}
              multiplier={0.6}
            />
          </div>
        </motion.div>
      </div>

      {/* Layer 3: Ambient Dust Particles */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cream/5 rounded-full blur-[1px]"
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: 0
            }}
            animate={{ 
              y: ["-10%", "110%"],
              opacity: [0, 0.3, 0],
              x: (Math.random() - 0.5) * 50 + "%"
            }}
            transition={{ 
              duration: Math.random() * 30 + 30, 
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 20
            }}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <footer className="relative w-full flex flex-col items-center z-30 pb-[var(--spacing-fluid-sm)]">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 2.5, duration: 2 }}
          className="flex flex-col items-center gap-4"
        >
          <span className="editorial-caption !text-[10px] tracking-[0.6em]">Scroll to Begin</span>
          <div className="w-[1px] h-20 bg-linear-to-b from-cream to-transparent" />
        </motion.div>
      </footer>
    </section>
  );
}
