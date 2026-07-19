import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import Lenis from "lenis";
import Hero from "./components/Hero";
import Room1 from "./components/Room1";
import Room2 from "./components/Room2";
import Room3 from "./components/Room3";
import Room4 from "./components/Room4";
import Room5 from "./components/Room5";
import Room6 from "./components/Room6";
import Room7 from "./components/Room7";
import Room8 from "./components/Room8";
import Menu from "./components/Menu";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Simulate preloader
    const timer = setTimeout(() => setLoading(false), 3500);
    return () => {
      clearTimeout(timer);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative bg-espresso">
      <div className="grain" />
      <div className="vignette" />
      
      <AnimatePresence>
        {loading && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 z-[10000] bg-espresso flex items-center justify-center overflow-hidden"
          >
            <div className="text-center relative">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.5 }}
                className="mb-12 relative"
              >
                <div className="w-32 h-32 border border-cream/10 rounded-full flex items-center justify-center overflow-hidden relative">
                  <motion.div 
                    animate={{ 
                      y: [60, -20, 60],
                      scale: [1, 1.4, 1],
                      opacity: [0.2, 0.5, 0.2]
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="w-16 h-16 bg-caramel rounded-full blur-[20px]"
                  />
                  <div className="absolute inset-0 bg-radial-gradient from-transparent to-espresso" />
                </div>
              </motion.div>
              
              <div className="overflow-hidden h-6">
                <motion.p
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="font-secondary text-[10px] uppercase tracking-[0.8em] text-cream/40"
                >
                  Slowing down time
                </motion.p>
              </div>
              
              <div className="w-32 h-[1px] bg-cream/5 mt-8 mx-auto relative overflow-hidden">
                <motion.div 
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 3, ease: "easeInOut", repeat: Infinity }}
                  className="absolute inset-0 bg-caramel/40"
                />
              </div>
            </div>

            {/* Background Atmosphere */}
            <div className="absolute inset-0 bg-linear-to-b from-espresso via-transparent to-espresso opacity-50" />
          </motion.div>
        )}
      </AnimatePresence>

      <main className={loading ? "hidden" : "block"}>
        <Hero />
        <Room1 />
        <Room2 />
        <Room3 />
        <Room4 />
        <Menu />
        <Room5 />
        <Room6 />
        <Room7 />
        <Room8 />
        
        <footer className="bg-espresso py-32 px-6 border-t border-cream/5 relative overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24 items-end">
            <div className="md:col-span-8 space-y-12">
              <h4 className="editorial-heading !text-[clamp(4rem,10vw,12rem)] leading-[0.8] mb-8">Melting<br />Point</h4>
              <p className="editorial-body text-cream/30 max-w-md leading-relaxed italic">
                We don't sell ice cream. We sell the quiet seconds where everything else disappears.
              </p>
            </div>
            
            <div className="md:col-span-4 flex flex-col items-start md:items-end gap-12 font-secondary">
              <div className="flex flex-col md:items-end gap-4">
                <span className="editorial-caption text-caramel/40 uppercase text-[9px] tracking-widest mb-2">Connect</span>
                <div className="flex gap-8 text-[11px] uppercase tracking-[0.3em] text-cream/60">
                  <a href="#" className="hover:text-caramel transition-colors duration-500">Instagram</a>
                  <a href="#" className="hover:text-caramel transition-colors duration-500">Archive</a>
                  <a href="#" className="hover:text-caramel transition-colors duration-500">Journal</a>
                </div>
              </div>
              
              <div className="flex flex-col md:items-end gap-2 pt-8 border-t border-cream/5 w-full md:w-auto">
                <p className="text-[10px] text-cream/20 uppercase tracking-[0.4em] font-secondary">
                  EST. 2024 — LEEDS CORN EXCHANGE
                </p>
                <p className="text-[9px] text-cream/10 uppercase tracking-[0.2em]">
                  © 2026 MELTING POINT ICE CREAM. ALL RIGHTS PRESERVED.
                </p>
              </div>
            </div>
          </div>

          {/* Ambient visual in footer */}
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-caramel/5 blur-[120px] rounded-full pointer-events-none" />
        </footer>
      </main>
    </div>
  );
}
