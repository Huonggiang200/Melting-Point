import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import editorialVanillaFlowerImg from "../assets/images/editorial_vanilla_flower_1784455990908.jpg";
import ingredientStrawberrySingleImg from "../assets/images/ingredient_strawberry_single_1784449986420.jpg";
import ingredientPistachioSingleImg from "../assets/images/ingredient_pistachio_single_1784450000012.jpg";
import editorialChocolateMacroImg from "../assets/images/editorial_chocolate_macro_1784455973690.jpg";

const INGREDIENTS = [
  {
    name: "Bourbon Vanilla",
    origin: "Madagascar",
    image: editorialVanillaFlowerImg,
    poem: "Chosen not because it is sweeter, but because it leaves warmth behind.",
    reason: "Sourced from the Sava region, where the orchids are pollinated by hand at dawn.",
    pairing: "Pairs perfectly with Smoked Sea Salt and Cold Brew.",
    color: "rgba(255, 247, 244, 0.05)"
  },
  {
    name: "Wild Strawberry",
    origin: "Hampshire",
    image: ingredientStrawberrySingleImg,
    poem: "Picked at its brightest moment, before sweetness quietly fades.",
    reason: "Tiny, concentrated bursts of flavor that only appear for three weeks in June.",
    pairing: "Best enjoyed alongside Fresh Basil and Balsamic Reduction.",
    color: "rgba(248, 175, 201, 0.05)"
  },
  {
    name: "Roasted Pistachio",
    origin: "Bronte, Sicily",
    image: ingredientPistachioSingleImg,
    poem: "Grown in volcanic soil, capturing the intensity of the earth.",
    reason: "The 'Green Gold' of Sicily, harvested every two years to ensure depth.",
    pairing: "Complements Dark Honey and Roasted Almonds.",
    color: "rgba(216, 163, 95, 0.05)"
  },
  {
    name: "Single-Origin Chocolate",
    origin: "Ecuador",
    image: editorialChocolateMacroImg,
    poem: "Deep enough to stay with you, long after the last spoonful.",
    reason: "Arriba Nacional cacao beans, offering rare floral notes and a velvet finish.",
    pairing: "Divine with Espresso and Caramelized Orange.",
    color: "rgba(36, 23, 21, 0.2)"
  }
];

export default function Room3() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={containerRef} className="relative bg-espresso">
      {/* Intro Header */}
      <div className="h-screen w-full flex flex-col items-center justify-center text-center px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
          className="max-w-5xl"
        >
          <h2 className="editorial-heading mb-12">
            Every flavour<br />has a beginning.
          </h2>
          <div className="space-y-4">
            <p className="editorial-subheading text-cream/60 italic font-display">
              Before every scoop,
            </p>
            <p className="editorial-subheading text-cream/60 italic font-display">
              there is a place,
            </p>
            <p className="editorial-subheading text-cream/60 italic font-display">
              a season, and a story waiting to be discovered.
            </p>
          </div>
        </motion.div>
        
        {/* Subtle background glow */}
        <motion.div 
          animate={{ opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-caramel/5 blur-[120px] rounded-full -z-10" 
        />
      </div>

      {/* Ingredient Scenes */}
      <div className="relative">
        {INGREDIENTS.map((ingredient, index) => (
          <IngredientScene 
            key={ingredient.name} 
            ingredient={ingredient} 
            index={index}
            total={INGREDIENTS.length}
          />
        ))}
      </div>
    </section>
  );
}

function IngredientScene({ ingredient, index, total }: { ingredient: typeof INGREDIENTS[0], index: number, total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Parallax values
  const yFrame = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const yBotanical = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scaleFrame = useTransform(scrollYProgress, [0, 1], [0.95, 1.05]);
  const maskReveal = useTransform(scrollYProgress, [0, 0.3], ["inset(100% 0 0 0)", "inset(0% 0 0 0)"]);

  return (
    <div ref={ref} className="h-[150vh] relative w-full flex items-center justify-center overflow-hidden border-t border-cream/5 bg-animated-gradient">
      <motion.div 
        style={{ opacity }}
        className="sticky top-0 h-screen w-full flex items-center justify-center px-[var(--spacing-fluid-md)] lg:px-[var(--spacing-fluid-xl)]"
      >
        <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          {/* Editorial Frame (Foreground) */}
          <motion.div 
            style={{ 
              y: yFrame, 
              scale: scaleFrame,
              clipPath: maskReveal 
            }}
            className="lg:col-span-6 relative aspect-[4/5] bg-espresso/40 overflow-hidden shadow-2xl rounded-sm"
          >
            {/* Cinemagraph Image Layer */}
            <motion.div
              animate={{ 
                scale: shouldReduceMotion ? 1 : [1, 1.02, 1],
                x: shouldReduceMotion ? 0 : [-3, 3, -3],
                y: shouldReduceMotion ? 0 : [-2, 2, -2]
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-full"
            >
              <img 
                src={ingredient.image} 
                alt={ingredient.name}
                className="w-full h-full object-cover grayscale-[0.2] contrast-125"
              />
            </motion.div>

            {/* Subtle Cinemagraph Detail: Moving Light Reflection */}
            <motion.div 
              animate={{ 
                opacity: [0.1, 0.4, 0.1],
                x: ["-50%", "50%"]
              }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-linear-to-r from-transparent via-cream/10 to-transparent skew-x-12 mix-blend-overlay pointer-events-none"
            />

            {/* Faint ribbon of cold mist (Simulated) */}
            <motion.div
              animate={{ x: ["-100%", "200%"], opacity: [0, 0.2, 0] }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute top-1/2 left-0 w-full h-32 bg-cream/5 blur-3xl rounded-full"
            />
          </motion.div>

          {/* Content (Middle) */}
          <div className="lg:col-span-6 space-y-12 lg:pl-12">
            <header className="space-y-4">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 0.4, x: 0 }}
                className="editorial-caption block uppercase tracking-[0.5em] font-secondary text-caramel"
              >
                Origin: {ingredient.origin}
              </motion.span>
              <h3 className="editorial-heading !text-[clamp(3.5rem,6vw,6rem)]">
                {ingredient.name}
              </h3>
            </header>

            <div className="space-y-8 max-w-lg">
              <p className="editorial-subheading font-display italic text-cream/80 leading-relaxed">
                "{ingredient.poem}"
              </p>
              
              <div className="h-[1px] w-24 bg-caramel/30" />

              <div className="space-y-6">
                <div>
                  <h4 className="editorial-caption text-caramel/60 mb-2 uppercase tracking-widest font-secondary">The Story</h4>
                  <p className="editorial-body text-cream/60 leading-relaxed">
                    {ingredient.reason}
                  </p>
                </div>
                
                <div>
                  <h4 className="editorial-caption text-caramel/60 mb-2 uppercase tracking-widest font-secondary">The Pairing</h4>
                  <p className="editorial-body text-cream/40 italic">
                    {ingredient.pairing}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ambient Moving Layer: Drifting Botanical elements */}
        <motion.div 
          style={{ y: yBotanical }}
          className="absolute -right-20 top-20 w-80 h-80 opacity-5 blur-[2px] pointer-events-none"
        >
          <img src={ingredient.image} alt="Botanical leaf" className="w-full h-full object-contain rotate-45" />
        </motion.div>
      </motion.div>
        <motion.div 
          style={{ y: useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]) }}
          className="absolute -left-32 bottom-20 w-96 h-96 opacity-5 blur-md pointer-events-none"
        >
          <img src={ingredient.image} alt="Botanical petal" className="w-full h-full object-contain -rotate-45" />
        </motion.div>

      {/* Progress Indicator */}
      <div className="absolute bottom-12 left-12 flex items-center gap-4 z-40">
        <span className="editorial-caption text-caramel">0{index + 1}</span>
        <div className="w-12 h-[1px] bg-cream/10 relative overflow-hidden">
          <motion.div 
            style={{ scaleX: scrollYProgress }}
            className="absolute inset-0 bg-caramel origin-left"
          />
        </div>
        <span className="editorial-caption text-cream/20">0{total}</span>
      </div>
    </div>
  );
}

