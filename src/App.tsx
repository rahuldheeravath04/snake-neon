/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#00FFFF] font-sans relative overflow-hidden flex flex-col items-center justify-center p-4 sm:p-8 crt-flicker">
      {/* Overlays */}
      <div className="absolute inset-0 scanlines" />
      <div className="absolute inset-0 static-noise" />
      
      {/* Header */}
      <header className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-10 border-b-4 border-[#FF00FF]">
        <h1 
          className="text-2xl md:text-4xl font-mono font-black tracking-tighter uppercase glitch-text" 
          data-text="SYS.OVERRIDE // SNAKE_PROTOCOL"
        >
          SYS.OVERRIDE // SNAKE_PROTOCOL
        </h1>
        <div className="text-[#FF00FF] font-mono text-xs md:text-sm animate-pulse">
          STATUS: COMPROMISED
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-start justify-center gap-12 z-10 mt-24 lg:mt-12">
        
        {/* Game Container */}
        <div className="flex-1 w-full flex justify-center">
          <SnakeGame />
        </div>

        {/* Sidebar / Music Player */}
        <div className="w-full lg:w-96 flex flex-col gap-8 shrink-0">
          <div className="bg-[#050505] border-4 border-[#00FFFF] p-6 box-glitch relative">
            <div className="absolute top-0 left-0 bg-[#00FFFF] text-[#050505] font-mono text-xs px-2 py-1 -translate-y-full border-t-4 border-l-4 border-r-4 border-[#00FFFF]">
              AUDIO_SUBSYSTEM.EXE
            </div>
            <MusicPlayer />
          </div>
          
          {/* Decorative Element */}
          <div className="hidden lg:flex flex-col gap-2 p-4 border-4 border-[#FF00FF] bg-[#050505] box-glitch relative">
            <div className="absolute top-0 right-0 bg-[#FF00FF] text-[#050505] font-mono text-xs px-2 py-1 -translate-y-full border-t-4 border-l-4 border-r-4 border-[#FF00FF]">
              DIAGNOSTICS
            </div>
            <div className="text-[#00FFFF] font-mono text-sm">
              &gt; MEMORY_LEAK_DETECTED<br/>
              &gt; OVERWRITING_SECTORS...<br/>
              &gt; AESTHETIC_CORRUPTION: 99%<br/>
              <span className="animate-pulse text-[#FF00FF]">&gt; AWAITING_INPUT_</span>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
