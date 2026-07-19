import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import macroMeltImg from "../assets/images/macro_melt_1784449781754.jpg";

export default function Room1() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-espresso">
      <motion.div style={{ scale, opacity }} className="absolute inset-0 z-0">
        <img 
          src={macroMeltImg} 
          alt="Macro Melt"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-espresso/20" />
      </motion.div>

      <div className="relative z-10 text-center max-w-4xl px-6">
        <div className="overflow-hidden mb-8">
          <motion.p 
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            transition={{ duration: 1.8, ease: [0.19, 1, 0.22, 1] }}
            className="text-[clamp(2.5rem,5vw,5rem)] font-display"
          >
            Nothing lasts forever.
          </motion.p>
        </div>
        <div className="overflow-hidden">
          <motion.p 
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            transition={{ duration: 1.8, ease: [0.19, 1, 0.22, 1], delay: 0.3 }}
            className="text-[clamp(1.25rem,2vw,2rem)] font-secondary font-light italic text-caramel/80"
          >
            That's why every scoop matters.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
