import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { MemoryResult } from "../types";
import { Loader2 } from "lucide-react";

export default function Room8() {
  const [words, setWords] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MemoryResult | null>(null);

  const generateMemory = async () => {
    if (!words.trim()) return;
    setLoading(true);
    try {
      const response = await fetch("/api/memory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ words }),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen w-full bg-espresso py-[var(--spacing-fluid-xl)] flex items-center justify-center overflow-hidden border-t border-cream/5">
      <div className="max-w-4xl w-full px-6 z-10">
        {!result ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, ease: [0.19, 1, 0.22, 1] }}
            className="text-center space-y-16"
          >
            <div className="space-y-6">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 0.4, x: 0 }}
                className="editorial-caption block uppercase tracking-[0.5em] font-secondary text-caramel"
              >
                Vol. 08: Synthesis
              </motion.span>
              <h3 className="editorial-heading !text-[clamp(3rem,6vw,6rem)] leading-none">
                If one flavour became<br />one memory...
              </h3>
            </div>
            
            <div className="relative group max-w-2xl mx-auto">
              <input
                type="text"
                value={words}
                onChange={(e) => setWords(e.target.value)}
                placeholder="Summer. Grandma. First Date."
                className="w-full bg-transparent border-b border-cream/10 py-8 text-2xl md:text-5xl text-center focus:outline-none focus:border-caramel transition-colors font-display placeholder:text-cream/5 tracking-tight italic"
              />
              <motion.div 
                className="absolute bottom-0 left-0 h-[1px] bg-caramel/40" 
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 2, delay: 0.5 }}
              />
            </div>

            <div className="flex justify-center pt-8">
              <button
                onClick={generateMemory}
                disabled={loading || !words}
                className="btn-primary group disabled:opacity-30 disabled:pointer-events-none"
              >
                <span className="relative z-10 flex items-center gap-4">
                  {loading ? <Loader2 className="animate-spin w-4 h-4" /> : "Synthesize Memory"}
                </span>
                <motion.div 
                  className="absolute inset-0 bg-cream"
                  initial={{ y: "100%" }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
            className="relative"
          >
            <div 
              className="p-12 md:p-24 border border-cream/5 rounded-sm relative overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.5)] bg-cream/[0.02] backdrop-blur-xl"
              style={{ boxShadow: `0 50px 100px -20px ${result.color}22` }}
            >
              <div 
                className="absolute -top-40 -right-40 w-96 h-96 blur-[150px] rounded-full opacity-20"
                style={{ backgroundColor: result.color }}
              />
              
              <div className="space-y-12">
                <div className="space-y-4">
                  <span className="editorial-caption text-caramel/60 font-secondary uppercase text-[10px] tracking-[0.4em]">Generated Synthesis</span>
                  <h5 className="editorial-heading !text-[clamp(3rem,5vw,6rem)] leading-none">{result.name}</h5>
                </div>

                <p className="editorial-subheading text-[clamp(1.5rem,3vw,3rem)] font-display italic text-cream/80 leading-tight">
                  "{result.description}"
                </p>
                
                <div className="flex flex-wrap gap-4 pt-4">
                  {result.ingredients.map(ing => (
                    <span key={ing} className="editorial-caption text-[9px] uppercase tracking-widest px-6 py-2 border border-cream/10 rounded-full font-secondary bg-cream/5">
                      {ing}
                    </span>
                  ))}
                </div>

                <div className="pt-12 border-t border-cream/5">
                  <button
                    onClick={() => setResult(null)}
                    className="editorial-caption text-[10px] uppercase tracking-[0.4em] text-caramel/40 hover:text-caramel transition-all duration-700 font-secondary flex items-center gap-4"
                  >
                    <span>←</span> Create another memory
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Background Liquid Decoration */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 20, -20, 0],
          opacity: [0.02, 0.04, 0.02]
        }}
        transition={{ 
          duration: 30, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute -bottom-1/4 -left-1/4 w-[1200px] h-[1200px] bg-caramel/5 blur-[250px] rounded-full pointer-events-none"
      />
      
      {/* Top right secondary glow */}
      <motion.div
        animate={{
          opacity: [0.01, 0.03, 0.01],
          y: [0, 50, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 5 }}
        className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-cream/5 blur-[200px] rounded-full pointer-events-none"
      />
    </section>
  );
}
