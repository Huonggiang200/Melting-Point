import { motion, AnimatePresence } from "motion/react";
import { CHAPTERS } from "../data";
import { useState } from "react";

export default function Menu() {
  const [activeChapter, setActiveChapter] = useState(CHAPTERS[0]);

  return (
    <section className="relative min-h-screen w-full bg-espresso py-32 flex flex-col items-center">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col md:flex-row gap-20 items-start">
          {/* Chapter Navigation */}
          <div className="w-full md:w-5/12 lg:w-4/12 md:sticky md:top-32 h-fit">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 0.3, x: 0 }}
              className="editorial-caption text-caramel mb-20 uppercase tracking-[0.5em] font-secondary"
            >
              Archive Collections
            </motion.h2>
            <div className="space-y-16">
              {CHAPTERS.map((chapter, i) => (
                <motion.button
                  key={chapter.id}
                  onClick={() => setActiveChapter(chapter)}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
                  className={`block text-left group transition-all duration-1000 ${activeChapter.id === chapter.id ? 'opacity-100' : 'opacity-10'}`}
                >
                  <span className="block text-[10px] uppercase tracking-[0.6em] text-caramel mb-4 font-secondary">0{i + 1}</span>
                  <span className="editorial-heading !text-[clamp(2.5rem,5vw,4.5rem)] group-hover:pl-6 transition-all duration-1000 ease-out italic leading-none">{chapter.title}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Active Chapter Details */}
          <div className="w-full md:w-7/12 lg:w-8/12 md:pl-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapter.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                className="space-y-12"
              >
                <div>
                  <p className="editorial-subheading text-cream/60 max-w-lg mb-12 italic">
                    {activeChapter.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-20">
                  {activeChapter.flavors.map((flavor) => (
                    <div key={flavor.id} className="group flex flex-col md:flex-row gap-12 items-center border-t border-cream/5 pt-20">
                      <div className="w-full md:w-1/2 aspect-square overflow-hidden rounded-sm grayscale-[0.8] group-hover:grayscale-0 transition-all duration-[2000ms]">
                        <img src={flavor.image} alt={flavor.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3000ms]" />
                      </div>
                      <div className="w-full md:w-1/2 space-y-8">
                        <h4 className="editorial-heading !text-[clamp(2rem,3vw,3.5rem)]">{flavor.name}</h4>
                        <p className="editorial-body text-cream/50 leading-relaxed text-sm">{flavor.story}</p>
                        <div className="grid grid-cols-2 gap-8 pt-8 border-t border-cream/5">
                          <div>
                            <p className="editorial-caption text-caramel/60 mb-2 font-secondary uppercase text-[10px] tracking-widest">Provenance</p>
                            <p className="text-sm font-secondary text-cream/80">{flavor.origin}</p>
                          </div>
                          <div>
                            <p className="editorial-caption text-caramel/60 mb-2 font-secondary uppercase text-[10px] tracking-widest">Intensity</p>
                            <p className="text-sm font-secondary text-cream/80">{flavor.temperature}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
