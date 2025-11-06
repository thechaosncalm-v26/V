import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import RecommendedSongs from './components/RecommendedSongs';
import Features from './components/Features';
import PlaylistsSection from './components/PlaylistsSection';
import Carousel from './components/Carousel';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import Search from './components/Search';
import Player from './components/Player';
import type { Song } from './types';

export type View = 'home' | 'search' | 'library';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('home');
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [queue, setQueue] = useState<Song[]>([]);

  const handlePlaySong = (song: Song, songQueue: Song[]) => {
    setCurrentSong(song);
    setQueue(songQueue);
    setIsPlaying(true);
  };

  const handleTogglePlayPause = () => {
    if (currentSong) {
      setIsPlaying(!isPlaying);
    }
  };

  const handleNextSong = () => {
    if (!currentSong || queue.length === 0) return;
    const currentIndex = queue.findIndex(song => song.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % queue.length;
    setCurrentSong(queue[nextIndex]);
    setIsPlaying(true);
  };
  
  const handlePrevSong = () => {
    if (!currentSong || queue.length === 0) return;
    const currentIndex = queue.findIndex(song => song.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + queue.length) % queue.length;
    setCurrentSong(queue[prevIndex]);
    setIsPlaying(true);
  };


  const renderView = () => {
    switch (activeView) {
      case 'search':
        return <Search onPlay={handlePlaySong} />;
      case 'library':
        return (
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <h1 className="text-4xl font-bold">Your Library</h1>
            <p className="text-lg text-brand-accent mt-4">This feature is coming soon!</p>
          </div>
        );
      case 'home':
      default:
        return (
          <>
            <Hero />
            <RecommendedSongs onPlay={handlePlaySong} />
            <Features />
            <PlaylistsSection onPlay={handlePlaySong} />
            <Carousel />
            <CallToAction />
          </>
        );
    }
  };

  return (
    <div className="bg-brand-dark min-h-screen text-brand-light font-sans">
      <Header activeView={activeView} onNavigate={setActiveView} />
      <main>
        {renderView()}
      </main>
      <Footer />
      <Player 
        currentSong={currentSong}
        isPlaying={isPlaying}
        onTogglePlayPause={handleTogglePlayPause}
        onNext={handleNextSong}
        onPrev={handlePrevSong}
      />
    </div>
  );
};

export default App;