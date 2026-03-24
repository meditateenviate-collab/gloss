import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function CybertruckAnimation() {
  // Generate many bubbles
  const bubbles = [...Array(60)].map((_, i) => ({
    id: i,
    size: Math.random() * 8 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 10,
    duration: Math.random() * 5 + 4,
  }));

  // Generate sparkles
  const sparkles = [...Array(15)].map((_, i) => ({
    id: i,
    x: Math.random() * 70 + 15,
    y: Math.random() * 50 + 25,
    delay: Math.random() * 5,
  }));

  return (
    <div className="relative w-full h-64 overflow-hidden rounded-[2.5rem] bg-brand-black/60 border border-white/10 flex items-center justify-center group">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 via-transparent to-brand-accent/10 pointer-events-none" />

      {/* Bubbles Floating Everywhere (Background Layer) */}
      {bubbles.slice(0, 30).map((bubble) => (
        <motion.div
          key={`bg-${bubble.id}`}
          initial={{ 
            y: 300, 
            x: `${bubble.x}%`, 
            opacity: 0,
            scale: 0.3 
          }}
          animate={{ 
            y: -100, 
            opacity: [0, 0.6, 0],
            scale: [0.3, 1, 0.6],
          }}
          transition={{ 
            duration: bubble.duration, 
            repeat: Infinity, 
            delay: bubble.delay,
            ease: "linear"
          }}
          className="absolute rounded-full border border-white/20 bg-white/5 backdrop-blur-[1px]"
          style={{ width: bubble.size, height: bubble.size }}
        />
      ))}

      {/* Realistic Car PNG (High Detail) */}
      <motion.div
        initial={{ x: -600, opacity: 0, scale: 0.9 }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        transition={{ 
          duration: 3, 
          ease: [0.16, 1, 0.3, 1],
          // No repeat - it enters and stays
        }}
        className="relative z-10 w-full max-w-md px-4"
      >
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1000"
            alt="Detailed Luxury Sports Car"
            className="w-full h-auto object-contain drop-shadow-[0_0_40px_rgba(0,112,243,0.5)] rounded-xl filter brightness-110 contrast-110"
            referrerPolicy="no-referrer"
          />
          
          {/* Sparkles on the car */}
          {sparkles.map((sparkle) => (
            <motion.div
              key={sparkle.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: [0, 1.5, 0],
                opacity: [0, 1, 0],
                rotate: [0, 90]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                delay: sparkle.delay,
                repeatDelay: Math.random() * 4
              }}
              className="absolute z-20"
              style={{ left: `${sparkle.x}%`, top: `${sparkle.y}%` }}
            >
              <Sparkles className="w-5 h-5 text-white fill-white drop-shadow-[0_0_10px_white]" />
            </motion.div>
          ))}
        </div>

        {/* One-time "Wipe" Reveal Effect */}
        <motion.div
          initial={{ x: "-150%" }}
          animate={{ x: "250%" }}
          transition={{ 
            delay: 2,
            duration: 2.5, 
            ease: "easeInOut" 
          }}
          className="absolute inset-0 z-30 pointer-events-none overflow-hidden"
        >
          <div className="w-32 h-full bg-white/40 backdrop-blur-2xl skew-x-12 border-l border-r border-white/60 shadow-[0_0_60px_rgba(255,255,255,0.4)]" />
        </motion.div>
      </motion.div>

      {/* Bubbles Floating Everywhere (Foreground Layer) */}
      {bubbles.slice(30).map((bubble) => (
        <motion.div
          key={`fg-${bubble.id}`}
          initial={{ 
            y: 300, 
            x: `${bubble.x}%`, 
            opacity: 0,
            scale: 0.5 
          }}
          animate={{ 
            y: -100, 
            opacity: [0, 0.9, 0],
            scale: [0.5, 1.4, 0.8],
          }}
          transition={{ 
            duration: bubble.duration - 1, 
            repeat: Infinity, 
            delay: bubble.delay,
            ease: "linear"
          }}
          className="absolute z-40 rounded-full border border-white/40 bg-white/20 backdrop-blur-[2px]"
          style={{ width: bubble.size * 1.5, height: bubble.size * 1.5 }}
        />
      ))}

      {/* Ground Reflection & Shadow */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 2 }}
        className="absolute bottom-8 w-2/3 h-6 bg-brand-blue/30 blur-3xl rounded-full" 
      />
    </div>
  );
}
