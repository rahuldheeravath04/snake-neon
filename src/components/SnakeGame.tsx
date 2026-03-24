import { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 100;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const directionRef = useRef(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (isGameOver) {
        if (e.key === 'Enter' || e.key === ' ') resetGame();
        return;
      }

      if (e.key === ' ') {
        setIsPaused((p) => !p);
        return;
      }

      const currentDir = directionRef.current;
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) {
            setDirection({ x: 0, y: -1 });
            directionRef.current = { x: 0, y: -1 };
          }
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) {
            setDirection({ x: 0, y: 1 });
            directionRef.current = { x: 0, y: 1 };
          }
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) {
            setDirection({ x: -1, y: 0 });
            directionRef.current = { x: -1, y: 0 };
          }
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) {
            setDirection({ x: 1, y: 0 });
            directionRef.current = { x: 1, y: 0 };
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameOver]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + direction.x,
          y: head.y + direction.y,
        };

        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          handleGameOver();
          return prevSnake;
        }

        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          handleGameOver();
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const currentSpeed = Math.max(40, BASE_SPEED - Math.floor(score / 50) * 8);
    const gameLoop = setInterval(moveSnake, currentSpeed);

    return () => clearInterval(gameLoop);
  }, [direction, food, isGameOver, isPaused, score, generateFood]);

  const handleGameOver = () => {
    setIsGameOver(true);
    setHighScore((prev) => Math.max(prev, score));
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-2xl mx-auto font-mono">
      {/* Score Header */}
      <div className="w-full flex justify-between items-center bg-[#050505] border-4 border-[#00FFFF] p-4 box-glitch relative">
        <div className="absolute top-0 left-0 bg-[#00FFFF] text-[#050505] text-xs px-2 py-1 -translate-y-full border-t-4 border-l-4 border-r-4 border-[#00FFFF]">
          TELEMETRY
        </div>
        <div className="flex flex-col">
          <span className="text-[#FF00FF] text-sm uppercase tracking-wider">DATA_COLLECTED</span>
          <span className="text-3xl font-bold text-[#00FFFF]">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        
        <div className="flex flex-col items-end">
          <span className="text-[#FF00FF] text-sm uppercase tracking-wider">MAX_CAPACITY</span>
          <span className="text-2xl font-bold text-[#00FFFF]">
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative group p-2 border-4 border-[#FF00FF] bg-[#050505] box-glitch">
        <div 
          className="bg-[#050505] relative overflow-hidden"
          style={{
            width: 'min(85vw, 450px)',
            height: 'min(85vw, 450px)',
          }}
        >
          {/* Grid Background */}
          <div 
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'linear-gradient(to right, #00FFFF 1px, transparent 1px), linear-gradient(to bottom, #00FFFF 1px, transparent 1px)',
              backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
            }}
          />

          {/* Food */}
          <div
            className="absolute bg-[#FF00FF] animate-pulse"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(food.x / GRID_SIZE) * 100}%`,
              top: `${(food.y / GRID_SIZE) * 100}%`,
              boxShadow: '0 0 10px #FF00FF'
            }}
          />

          {/* Snake */}
          {snake.map((segment, index) => {
            const isHead = index === 0;
            return (
              <div
                key={`${segment.x}-${segment.y}-${index}`}
                className={`absolute ${isHead ? 'bg-[#00FFFF]' : 'bg-[#FF00FF]'}`}
                style={{
                  width: `${100 / GRID_SIZE}%`,
                  height: `${100 / GRID_SIZE}%`,
                  left: `${(segment.x / GRID_SIZE) * 100}%`,
                  top: `${(segment.y / GRID_SIZE) * 100}%`,
                  border: '1px solid #050505',
                  zIndex: isHead ? 10 : 1
                }}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {(isGameOver || isPaused) && (
          <div className="absolute inset-0 bg-[#050505]/90 flex flex-col items-center justify-center z-20 border-4 border-[#00FFFF] m-2">
            <h2 
              className="text-2xl md:text-4xl font-mono font-black mb-4 uppercase glitch-text text-center"
              data-text={isGameOver ? 'FATAL_ERROR' : 'SYS_PAUSED'}
            >
              {isGameOver ? 'FATAL_ERROR' : 'SYS_PAUSED'}
            </h2>
            {isGameOver && (
              <p className="text-[#FF00FF] mb-8 font-mono animate-pulse">COLLISION_DETECTED</p>
            )}
            
            <button
              onClick={isGameOver ? resetGame : () => setIsPaused(false)}
              className="px-6 py-3 bg-[#00FFFF] text-[#050505] font-bold uppercase hover:bg-[#FF00FF] hover:text-[#00FFFF] transition-none border-2 border-[#00FFFF] hover:border-[#FF00FF]"
            >
              {isGameOver ? 'REBOOT_SEQ' : 'RESUME_SEQ'}
            </button>
          </div>
        )}
      </div>

      {/* Controls Hint */}
      <div className="text-[#00FFFF] text-xs font-mono flex gap-4 uppercase border border-[#FF00FF] p-2 bg-[#050505]">
        <span>[W,A,S,D/ARROWS]: NAVIGATE</span>
        <span>[SPACE]: HALT</span>
      </div>
    </div>
  );
}
