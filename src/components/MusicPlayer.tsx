import { useState, useRef, useEffect } from 'react';

const TRACKS = [
  {
    id: 1,
    title: 'DATA_STREAM_01.WAV',
    artist: 'UNKNOWN_ENTITY',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: 2,
    title: 'CORRUPTED_SECTOR.MP3',
    artist: 'SYS_ADMIN',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: 3,
    title: 'VOID_RESONANCE.FLAC',
    artist: 'ALGORITHM_X',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((e) => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  return (
    <div className="flex flex-col gap-4 font-mono">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />
      
      {/* Track Info */}
      <div className="border-2 border-[#FF00FF] p-3 bg-[#050505]">
        <h3 className="text-[#00FFFF] text-lg uppercase tracking-widest mb-1">
          {currentTrack.title}
        </h3>
        <p className="text-[#FF00FF] text-sm uppercase">
          SRC: {currentTrack.artist}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-4 border-2 border-[#00FFFF] bg-[#050505] relative overflow-hidden">
        <div 
          className="h-full bg-[#FF00FF]"
          style={{ width: `${progress}%` }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-[10px] text-[#050505] mix-blend-difference font-bold">
          {Math.round(progress)}% DECODED
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-4 gap-2 mt-2">
        <button 
          onClick={toggleMute}
          className="border-2 border-[#00FFFF] bg-[#050505] text-[#00FFFF] hover:bg-[#00FFFF] hover:text-[#050505] py-2 uppercase text-sm font-bold transition-none"
        >
          {isMuted ? 'UNMUTE' : 'MUTE'}
        </button>

        <button 
          onClick={prevTrack}
          className="border-2 border-[#FF00FF] bg-[#050505] text-[#FF00FF] hover:bg-[#FF00FF] hover:text-[#050505] py-2 uppercase text-sm font-bold transition-none"
        >
          &lt;&lt;
        </button>
        
        <button 
          onClick={togglePlay}
          className="border-2 border-[#00FFFF] bg-[#00FFFF] text-[#050505] hover:bg-[#050505] hover:text-[#00FFFF] py-2 uppercase text-sm font-bold transition-none"
        >
          {isPlaying ? 'HALT' : 'EXEC'}
        </button>

        <button 
          onClick={nextTrack}
          className="border-2 border-[#FF00FF] bg-[#050505] text-[#FF00FF] hover:bg-[#FF00FF] hover:text-[#050505] py-2 uppercase text-sm font-bold transition-none"
        >
          &gt;&gt;
        </button>
      </div>
    </div>
  );
}
