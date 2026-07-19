import { motion } from "motion/react";
import { useRef } from "react";
import polaroidMemoriesImg from "../assets/images/polaroid_memories_1784449826640.jpg";

const REVIEWS = [
  { text: "Tastes like my childhood summers in the Lake District. Pure joy.", author: "Elena R.", rotation: -5, x: -15, y: -10 },
  { text: "The roasted pistachio is transformative. I sat for 20 minutes just... being.", author: "Marcus T.", rotation: 3, x: 10, y: -20 },
  { text: "Finally, someone who understands that ice cream is an art form.", author: "Sarah L.", rotation: -2, x: 20, y: 5 },
  { text: "The salted caramel balanced my whole day. Thank you Johno.", author: "David W.", rotation: 6, x: -5, y: 15 },
];

export default function Room5() {
  return (
    <section className="relative min-h-screen w-full bg-espresso py-[var(--spacing-fluid-xl)] overflow-hidden flex items-center justify-center border-t border-cream/5">
      <div className="max-w-7xl mx-auto px-6 relative w-full h-[clamp(800px,100vh,1000px)] flex flex-col justify-center">
        
        <div className="mb-24 lg:mb-32">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 0.4, x: 0 }}
            className="editorial-caption block uppercase tracking-[0.5em] font-secondary text-caramel mb-4"
          >
            Vol. 05: Memory
          </motion.span>
          <motion.h3 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="editorial-heading !text-[clamp(3.5rem,6vw,6rem)]"
          >
            Moments shared.
          </motion.h3>
        </div>

        <div className="relative flex-1">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              animate={{ 
                y: [0, -10, 0],
                rotate: [review.rotation, review.rotation + 1, review.rotation - 1, review.rotation]
              }}
              transition={{ 
                opacity: { duration: 1.8, delay: i * 0.15, ease: [0.19, 1, 0.22, 1] },
                scale: { duration: 1.8, delay: i * 0.15, ease: [0.19, 1, 0.22, 1] },
                y: { duration: 8 + i * 2, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 12 + i * 3, repeat: Infinity, ease: "easeInOut" }
              }}
              whileHover={{ scale: 1.05, zIndex: 50, rotate: 0 }}
              className="absolute pointer-events-auto"
              style={{
                left: `calc(50% + ${review.x}%)`,
                top: `calc(50% + ${review.y}%)`,
              }}
            >
              <div className="bg-espresso p-4 pb-12 shadow-[0_30px_60px_rgba(0,0,0,0.5)] border border-cream/10 w-64 md:w-80 backdrop-blur-sm">
                <div className="aspect-square bg-cream/5 mb-6 overflow-hidden relative">
                  <img 
                    src={polaroidMemoriesImg} 
                    alt="Memory"
                    className="w-full h-full object-cover grayscale contrast-125 opacity-60"
                  />
                  <div className="absolute inset-0 bg-espresso/20" />
                </div>
                <p className="editorial-body text-base text-cream/80 leading-relaxed italic mb-4 font-display">
                  "{review.text}"
                </p>
                <p className="editorial-caption text-[10px] uppercase tracking-widest text-caramel/60 font-secondary">
                  — {review.author}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 max-w-sm ml-auto text-right">
          <p className="editorial-body text-cream/30 text-sm leading-relaxed italic">
            "Every scoop carries a story. Some are whispered, some are laughed out loud. All are precious."
          </p>
        </div>
      </div>

      {/* Ambient Visuals */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] overflow-hidden">
        <span className="text-[40vh] font-display absolute -bottom-20 -left-20 whitespace-nowrap">ARCHIVE</span>
      </div>
    </section>
  );
}
