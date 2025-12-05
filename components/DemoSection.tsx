import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RefreshCw, Settings, Download } from 'lucide-react';

const DemoSection: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeBars, setActiveBars] = useState<number[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Use a royalty-free rock music sample
  const AUDIO_URL = "https://cdn.pixabay.com/audio/2022/03/21/audio_54693a1154.mp3"; 

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.error("Playback failed", e));
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration || 1;
      setProgress((current / duration) * 100);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  const handleDownload = () => {
    // In a real app, this would trigger a file download
    const link = document.createElement('a');
    link.href = AUDIO_URL;
    link.download = 'BocchiRock_Demo.mp3';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Visualizer simulation
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        // Randomize visuals to sync with "beat"
        setActiveBars(Array.from({ length: 32 }, () => Math.random() * 100));
      }, 100);
    } else {
      setActiveBars(Array.from({ length: 32 }, () => 20)); // Resting state
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <section id="demo" className="py-20 bg-gradient-to-b from-deep-dark to-[#0f0f1a] overflow-hidden">
      <audio 
        ref={audioRef} 
        src={AUDIO_URL} 
        onTimeUpdate={handleTimeUpdate} 
        onEnded={handleEnded}
        preload="metadata"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Live Demo</h2>
          <p className="text-gray-400">AIが生成した実際のロックサウンドを体験してください</p>
        </div>

        {/* DAW Interface Simulation */}
        <div className="bg-[#1a1a24] rounded-xl border border-white/10 shadow-2xl overflow-hidden backdrop-blur-sm">
          {/* Toolbar */}
          <div className="bg-[#2a2a35] px-6 py-4 flex items-center justify-between border-b border-white/5">
            <div className="flex items-center space-x-4">
              <div className="flex space-x-1">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-xs font-mono text-gray-400 ml-4">PROJECT: POWER_CHORD_DEMO</span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-400 hover:text-white cursor-not-allowed"><Settings size={18} /></button>
              <button 
                onClick={handleDownload}
                className="text-neon-blue hover:text-white flex items-center text-xs font-bold border border-neon-blue px-3 py-1 rounded cursor-pointer hover:bg-neon-blue/10 transition-colors"
              >
                <Download size={14} className="mr-1" /> MP3
              </button>
            </div>
          </div>

          {/* Visualization Area */}
          <div className="p-8 h-64 flex items-end justify-center space-x-1 bg-black/40 relative">
             {/* Grid Lines */}
             <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 pointer-events-none opacity-20">
                <div className="border-r border-white/10"></div>
                <div className="border-r border-white/10"></div>
                <div className="border-r border-white/10"></div>
                <div className="border-r border-white/10"></div>
             </div>

             {/* Bars */}
             {Array.from({ length: 32 }).map((_, i) => (
               <div 
                 key={i}
                 className="w-2 bg-gradient-to-t from-neon-blue to-neon-pink rounded-t transition-all duration-100 ease-in-out"
                 style={{ 
                   height: `${activeBars[i] || 20}%`,
                   opacity: isPlaying ? 1 : 0.5 
                 }}
               ></div>
             ))}
          </div>

          {/* Controls */}
          <div className="px-6 py-6 bg-[#252530] flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div className="flex items-center space-x-4">
               <button 
                 onClick={togglePlay}
                 className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform"
               >
                 {isPlaying ? <Pause className="fill-current" /> : <Play className="fill-current ml-1" />}
               </button>
               <div>
                 <div className="text-white font-bold text-sm">Hard Rock Energy</div>
                 <div className="text-gray-500 text-xs">Generated by BocchiRock AI</div>
               </div>
            </div>

            {/* Progress Bar */}
            <div className="flex-1 w-full md:max-w-md mx-4">
              <div className="h-1 bg-gray-700 rounded-full overflow-hidden cursor-pointer" 
                   onClick={(e) => {
                     const rect = e.currentTarget.getBoundingClientRect();
                     const x = e.clientX - rect.left;
                     const width = rect.width;
                     const percentage = x / width;
                     if(audioRef.current) {
                        audioRef.current.currentTime = percentage * audioRef.current.duration;
                     }
                   }}>
                <div 
                  className="h-full bg-neon-blue transition-all duration-100"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <div className="flex justify-between mt-1 text-[10px] text-gray-500 font-mono">
                <span>00:00</span>
                <span>02:15</span>
              </div>
            </div>

            <button 
              className="flex items-center text-gray-300 hover:text-white text-sm font-medium hover:bg-white/5 px-4 py-2 rounded-lg transition-colors cursor-pointer"
              onClick={() => {
                if(audioRef.current) {
                  audioRef.current.currentTime = 0;
                  audioRef.current.play();
                  setIsPlaying(true);
                }
              }}
            >
              <RefreshCw size={16} className={`mr-2 ${isPlaying ? 'animate-spin' : ''}`} />
              再生成 (Replay)
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;