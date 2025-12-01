'use client';

import { Button } from '@/components/livekit/button';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mic, Sparkles, Play } from 'lucide-react';

interface ImprovWelcomeProps {
  onStartGame: (playerName: string) => void;
}

export const ImprovWelcome = ({ onStartGame }: ImprovWelcomeProps) => {
  const [playerName, setPlayerName] = useState('');
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleStart = () => {
    if (playerName.trim()) {
      onStartGame(playerName.trim());
    }
  };

  if (!mounted) return null;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0a0a0f]">
      {/* Rich Aurora Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/40 via-[#0a0a0f] to-[#0a0a0f]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-rose-900/20 via-[#0a0a0f] to-[#0a0a0f]" />
      
      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 blur-[100px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-blue-600/20 to-teal-600/20 blur-[100px]"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <section className="relative flex flex-col items-center justify-center h-full px-4 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl w-full"
        >
          {/* Main Card */}
          <div className="relative backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-3xl p-12 md:p-16 shadow-2xl shadow-black/50 overflow-hidden">
            
            {/* Glossy Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent pointer-events-none" />

            <div className="relative flex flex-col items-center text-center">
              
              {/* Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                className="mb-8 relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 blur-2xl opacity-40 rounded-full" />
                <div className="relative bg-gradient-to-br from-gray-900 to-black p-5 rounded-2xl border border-white/10 shadow-xl">
                  <Mic className="w-10 h-10 text-amber-400" />
                </div>
              </motion.div>

              {/* Typography */}
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 text-white">
                Improv <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400">Battle</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-400 max-w-lg mb-10 font-light leading-relaxed">
                Step onto the stage. Experience the next generation of voice AI in a real-time improv comedy showdown.
              </p>

              {/* Input Area */}
              <div className="w-full max-w-sm space-y-4">
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500 to-rose-500 rounded-xl opacity-30 group-hover:opacity-70 transition duration-500 blur" />
                  <input
                    type="text"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleStart()}
                    placeholder="Enter your stage name"
                    className="relative w-full bg-black/80 text-white placeholder-gray-500 border border-white/10 rounded-xl px-6 py-4 text-center text-lg focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all"
                  />
                </div>

                <Button
                  onClick={handleStart}
                  disabled={!playerName.trim()}
                  className="w-full relative group overflow-hidden rounded-xl py-6 bg-white text-black font-semibold text-lg hover:scale-[1.02] transition-all duration-300 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-200 via-white to-rose-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative flex items-center justify-center gap-2">
                    Start the Show <Play className="w-4 h-4 fill-current" />
                  </span>
                </Button>
              </div>

              {/* Features */}
              <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-gray-500 font-medium">
                <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.05]">
                  <Sparkles className="w-3 h-3 text-amber-400" /> AI Host
                </span>
                <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.05]">
                  <Sparkles className="w-3 h-3 text-rose-400" /> Real-time Reactions
                </span>
                <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.05]">
                  <Sparkles className="w-3 h-3 text-blue-400" /> Murf Falcon TTS
                </span>
              </div>

            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};
