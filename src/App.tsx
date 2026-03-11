import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';
import { motion } from 'motion/react';
import { Music, Gamepad2, Zap, Terminal } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Glitch Overlays */}
      <div className="static-noise" />
      <div className="scanline" />
      
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-magenta-500/5 blur-[120px] rounded-full" />
      
      {/* Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-12 text-center z-10"
      >
        <div className="flex items-center justify-center gap-3 mb-2">
          <Zap className="text-cyan-400" size={24} />
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter neon-text glitch-text uppercase">
            NEON<span className="text-[#ff00ff] neon-text-magenta">SNAKE</span>
          </h1>
        </div>
        <p className="text-cyan-400/60 uppercase tracking-[0.5em] text-sm font-display">SYSTEM_STATUS: OPERATIONAL // ARCADE_PROTOCOL_INIT</p>
      </motion.header>

      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        {/* Left Section: Info/Music */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-4 flex flex-col gap-8 order-2 lg:order-1"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-cyan-400">
              <Music size={20} />
              <h2 className="font-display font-bold uppercase tracking-widest text-lg">AUDIO_CORE.EXE</h2>
            </div>
            <MusicPlayer />
          </div>

          <div className="hidden lg:block bg-black/40 border border-[#00ffff]/20 rounded-none p-6 backdrop-blur-md neon-border">
            <div className="flex items-center gap-2 mb-3 text-[#ff00ff]">
              <Terminal size={16} />
              <h3 className="font-display text-sm font-bold uppercase tracking-wider">COMMAND_LIST</h3>
            </div>
            <ul className="text-xl text-cyan-400/80 space-y-2 font-sans">
              <li className="flex items-center gap-2">
                <span className="text-[#ff00ff]">&gt;</span>
                NAVIGATE: ARROW_KEYS
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#ff00ff]">&gt;</span>
                CONSUME: CYAN_ORBS
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#ff00ff]">&gt;</span>
                AVOID: COLLISION_DETECTION
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#ff00ff]">&gt;</span>
                SUSPEND: SPACE_BAR
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Center Section: Game */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-8 flex flex-col items-center order-1 lg:order-2"
        >
          <div className="flex items-center gap-2 text-[#ff00ff] mb-6">
            <Gamepad2 size={24} />
            <h2 className="font-display font-bold uppercase tracking-widest text-2xl neon-text-magenta">TERMINAL_01</h2>
          </div>
          <SnakeGame />
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-16 text-cyan-400/20 text-sm font-display uppercase tracking-[0.8em] z-10"
      >
        [C] 2026 NEURAL_NET_ARCADE // ALL_RIGHTS_RESERVED
      </motion.footer>

      {/* Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.05]" 
        style={{ 
          backgroundImage: `linear-gradient(#00ffff 1px, transparent 1px), linear-gradient(90deg, #00ffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} 
      />
    </div>
  );
}
