import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GRID_SIZE, INITIAL_SPEED } from '../constants';
import { Trophy, RefreshCw, Play, Pause } from 'lucide-react';

type Point = { x: number; y: number };

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<'UP' | 'DOWN' | 'LEFT' | 'RIGHT'>('RIGHT');
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [highScore, setHighScore] = useState(0);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood());
    setDirection('RIGHT');
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    setSnake((prevSnake) => {
      const head = { ...prevSnake[0] };

      switch (direction) {
        case 'UP': head.y -= 1; break;
        case 'DOWN': head.y += 1; break;
        case 'LEFT': head.x -= 1; break;
        case 'RIGHT': head.x += 1; break;
      }

      // Check collisions
      if (
        head.x < 0 || head.x >= GRID_SIZE ||
        head.y < 0 || head.y >= GRID_SIZE ||
        prevSnake.some((segment) => segment.x === head.x && segment.y === head.y)
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [head, ...prevSnake];

      // Check food
      if (head.x === food.x && head.y === food.y) {
        setScore((s) => s + 10);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused((p) => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    gameLoopRef.current = setInterval(moveSnake, INITIAL_SPEED);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex justify-between w-full max-w-[400px] px-4">
        <div className="flex flex-col items-start">
          <span className="text-sm uppercase tracking-widest text-[#ff00ff] font-display">DATA_SCORE</span>
          <span className="text-4xl font-bold font-sans neon-text-magenta">{score}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-sm uppercase tracking-widest text-[#00ffff]/60 font-display">MAX_RECORD</span>
          <span className="text-4xl font-bold font-sans text-[#00ffff] neon-text">{highScore}</span>
        </div>
      </div>

      <div className="relative bg-black border-2 border-[#00ffff]/30 rounded-none overflow-hidden neon-border" style={{ width: 400, height: 400 }}>
        {/* Grid Background */}
        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 opacity-20 pointer-events-none">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-[#00ffff]/10" />
          ))}
        </div>

        {/* Snake */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${segment.x}-${segment.y}-${i}`}
            className={`absolute rounded-none ${i === 0 ? 'bg-[#ff00ff] neon-bg-magenta z-10' : 'bg-[#ff00ff]/60'}`}
            style={{
              width: 400 / GRID_SIZE - 2,
              height: 400 / GRID_SIZE - 2,
              left: segment.x * (400 / GRID_SIZE) + 1,
              top: segment.y * (400 / GRID_SIZE) + 1,
            }}
            initial={false}
            animate={{ scale: 1 }}
          />
        ))}

        {/* Food */}
        <motion.div
          className="absolute bg-[#00ffff] rounded-none neon-bg-cyan"
          style={{
            width: 400 / GRID_SIZE - 4,
            height: 400 / GRID_SIZE - 4,
            left: food.x * (400 / GRID_SIZE) + 2,
            top: food.y * (400 / GRID_SIZE) + 2,
          }}
          animate={{ 
            scale: [1, 1.4, 1],
            rotate: [0, 90, 180, 270, 360]
          }}
          transition={{ repeat: Infinity, duration: 0.5 }}
        />

        {/* Overlays */}
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center z-20"
            >
              {isGameOver ? (
                <>
                  <Trophy className="text-[#ff00ff] mb-4 animate-bounce" size={64} />
                  <h2 className="text-5xl font-display font-bold mb-2 neon-text-magenta glitch-text">CRITICAL_FAILURE</h2>
                  <p className="text-[#00ffff] text-2xl mb-6 font-sans">FINAL_DATA: {score}</p>
                  <button 
                    onClick={resetGame}
                    className="flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-[#ff00ff] text-[#ff00ff] rounded-none font-bold hover:bg-[#ff00ff] hover:text-black transition-all neon-border-magenta uppercase tracking-widest"
                  >
                    <RefreshCw size={20} />
                    REBOOT_SYSTEM
                  </button>
                </>
              ) : (
                <>
                  <Play className="text-[#00ffff] mb-4" size={64} />
                  <h2 className="text-5xl font-display font-bold mb-6 neon-text glitch-text">SYSTEM_HALTED</h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="flex items-center gap-2 px-10 py-4 bg-transparent border-2 border-[#00ffff] text-[#00ffff] rounded-none font-bold hover:bg-[#00ffff] hover:text-black transition-all neon-border uppercase tracking-widest"
                  >
                    RESUME_PROCESS
                  </button>
                  <p className="mt-6 text-sm text-[#00ffff]/40 uppercase tracking-[0.4em] font-display">INPUT_REQUIRED: [SPACE]</p>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-8 text-sm text-cyan-400/60 font-display uppercase tracking-[0.2em]">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[#ff00ff] neon-bg-magenta" />
          <span>SNAKE_ENTITY</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[#00ffff] neon-bg-cyan" />
          <span>DATA_ORB</span>
        </div>
      </div>
    </div>
  );
};
