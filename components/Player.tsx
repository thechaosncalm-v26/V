import React, { useRef, useEffect, useState } from 'react';
import type { Song } from '../types';

interface PlayerProps {
  currentSong: Song | null;
  isPlaying: boolean;
  onTogglePlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const LyricsModal: React.FC<{ song: Song, progress: number, onClose: () => void, isPlaying: boolean }> = ({ song, progress, onClose, isPlaying }) => {
  const [activeLyricIndex, setActiveLyricIndex] = useState(-1);
  const activeLyricRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!song.lyrics || !isPlaying) return;

    const newIndex = song.lyrics.findIndex((line, index) => {
      const nextLine = song.lyrics?.[index + 1];
      return progress >= line.time && (!nextLine || progress < nextLine.time);
    });

    if (newIndex !== -1) {
      setActiveLyricIndex(newIndex);
    }
  }, [progress, song.lyrics, isPlaying]);
  
  useEffect(() => {
    activeLyricRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
    });
  }, [activeLyricIndex]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
            onClose();
        }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
        window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-white z-[100] flex flex-col p-4 sm:p-6 lg:p-8">
       <div className="flex-shrink-0 flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
              <img src={song.cover} alt={song.album} className="w-16 h-16 rounded-md object-cover" />
              <div>
                  <h2 className="text-2xl font-bold text-brand-light">{song.title}</h2>
                  <p className="text-lg text-brand-accent">{song.artist}</p>
              </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full text-brand-accent hover:bg-gray-100 transition-colors">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
          </button>
       </div>
       <div className="flex-grow overflow-auto text-center">
            <div className="py-16">
                 {song.lyrics?.map((line, index) => (
                    <p 
                        key={`${line.time}-${index}`} 
                        ref={index === activeLyricIndex ? activeLyricRef : null}
                        className={`text-3xl md:text-4xl lg:text-5xl font-bold p-2 transition-all duration-300 ${index === activeLyricIndex ? 'text-brand-light scale-105' : 'text-gray-300'}`}
                    >
                        {line.text}
                    </p>
                ))}
            </div>
       </div>
    </div>
  );
};


const Player: React.FC<PlayerProps> = ({ currentSong, isPlaying, onTogglePlayPause, onNext, onPrev }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLyricsOpen, setIsLyricsOpen] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(error => console.error("Error playing audio:", error));
    } else {
      audio.pause();
    }
  }, [isPlaying, currentSong]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio && currentSong) {
      audio.src = currentSong.url;
      audio.load();
      if (isPlaying) {
         audio.play().catch(error => console.error("Error playing audio:", error));
      }
      setProgress(0);
    }
  }, [currentSong]);
  
  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (audio) {
      setProgress(audio.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    const audio = audioRef.current;
    if (audio) {
      setDuration(audio.duration);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (audio) {
      const newTime = Number(e.target.value);
      audio.currentTime = newTime;
      setProgress(newTime);
    }
  };
  
  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  if (!currentSong) {
    return null;
  }

  const hasLyrics = currentSong.lyrics && currentSong.lyrics.length > 0;

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 h-24 bg-brand-elevated border-t border-gray-200 shadow-lg z-50">
        <audio
          ref={audioRef}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={onNext}
          preload="metadata"
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          <div className="flex items-center space-x-4 w-1/4 min-w-0">
            <img src={currentSong.cover} alt={currentSong.album} className="w-16 h-16 rounded-md object-cover flex-shrink-0" />
            <div className="min-w-0">
              <p className="font-bold text-brand-light truncate">{currentSong.title}</p>
              <p className="text-sm text-brand-accent truncate">{currentSong.artist}</p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center w-1/2">
              <div className="flex items-center space-x-6">
                  <button onClick={onPrev} className="text-brand-accent hover:text-brand-light transition-colors" aria-label="Previous song">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"></path></svg>
                  </button>
                  <button onClick={onTogglePlayPause} className="w-12 h-12 rounded-full bg-brand-primary text-white flex items-center justify-center hover:bg-brand-secondary transition-transform duration-300 ease-in-out hover:scale-110" aria-label={isPlaying ? "Pause" : "Play"}>
                      {isPlaying ? (
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path></svg>
                      ) : (
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"></path></svg>
                      )}
                  </button>
                    <button onClick={onNext} className="text-brand-accent hover:text-brand-light transition-colors" aria-label="Next song">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M16 6h2v12h-2zm-4.5 6l-8.5-6v12z"></path></svg>
                  </button>
              </div>
              <div className="w-full flex items-center space-x-2 mt-2">
                  <span className="text-xs text-brand-accent w-10 text-center">{formatTime(progress)}</span>
                  <input
                      type="range"
                      value={progress}
                      max={duration || 0}
                      onChange={handleProgressChange}
                      className="w-full h-1 bg-gray-300 rounded-full appearance-none cursor-pointer accent-brand-primary"
                  />
                  <span className="text-xs text-brand-accent w-10 text-center">{formatTime(duration)}</span>
              </div>
          </div>

          <div className="w-1/4 flex justify-end items-center">
              {hasLyrics && (
                <button 
                  onClick={() => setIsLyricsOpen(true)}
                  className="p-2 rounded-full text-brand-accent hover:text-brand-primary hover:bg-gray-200 transition-colors"
                  aria-label="Show lyrics"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2H6zm2 4a1 1 0 100 2h4a1 1 0 100-2H8zm0 3a1 1 0 100 2h4a1 1 0 100-2H8zm0 3a1 1 0 100 2h2a1 1 0 100-2H8z"></path></svg>
                </button>
              )}
          </div>
        </div>
      </div>
      {isLyricsOpen && hasLyrics && (
        <LyricsModal song={currentSong} progress={progress} onClose={() => setIsLyricsOpen(false)} isPlaying={isPlaying} />
      )}
    </>
  );
};

export default Player;