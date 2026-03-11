import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { Track } from '../types';
import { DUMMY_TRACKS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
  };

  return (
    <div className="bg-black/60 backdrop-blur-xl border border-[#00ffff]/30 rounded-none p-6 w-full max-w-md neon-border relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-[#00ffff]/20 animate-pulse" />
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
      
      <div className="flex items-center gap-4 mb-6">
        <motion.div 
          key={currentTrack.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative w-24 h-24 rounded-none overflow-hidden border border-[#ff00ff]/50 neon-border-magenta"
        >
          <img 
            src={currentTrack.coverUrl} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover grayscale brightness-50 contrast-150"
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#ff00ff]/10">
              <div className="flex gap-1">
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [10, 30, 10] }}
                    transition={{ repeat: Infinity, duration: 0.3, delay: i * 0.1 }}
                    className="w-1 bg-[#ff00ff] rounded-none"
                  />
                ))}
              </div>
            </div>
          )}
        </motion.div>
        
        <div className="flex-1 overflow-hidden">
          <h3 className="font-display text-xl font-bold truncate neon-text glitch-text uppercase">{currentTrack.title}</h3>
          <p className="text-[#ff00ff] text-lg truncate font-sans tracking-tight">ARTIST: {currentTrack.artist}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative h-2 w-full bg-[#00ffff]/10 rounded-none overflow-hidden border border-[#00ffff]/20">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-[#00ffff] neon-bg-cyan"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-center gap-8">
          <button 
            onClick={handlePrev}
            className="p-2 text-[#00ffff]/60 hover:text-[#ff00ff] transition-colors"
          >
            <SkipBack size={24} />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 flex items-center justify-center bg-transparent border-2 border-[#ff00ff] text-[#ff00ff] rounded-none hover:bg-[#ff00ff] hover:text-black transition-all neon-border-magenta"
          >
            {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
          </button>
          
          <button 
            onClick={handleNext}
            className="p-2 text-[#00ffff]/60 hover:text-[#ff00ff] transition-colors"
          >
            <SkipForward size={24} />
          </button>
        </div>

        <div className="flex items-center gap-2 text-[#00ffff]/40 justify-center text-sm font-display uppercase tracking-[0.3em]">
          <Volume2 size={14} />
          <span>NEURAL_AUDIO_LINK_ACTIVE</span>
        </div>
      </div>
    </div>
  );
};
