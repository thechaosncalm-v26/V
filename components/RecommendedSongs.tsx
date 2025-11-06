import React from 'react';
import type { Song } from '../types';
import { songs } from '../data/songs';

interface RecommendedSongsProps {
  onPlay: (song: Song, queue: Song[]) => void;
}

const recommendedSongs: Song[] = songs.slice(0, 7);

const SongCard: React.FC<{ song: Song, onPlay: () => void }> = ({ song, onPlay }) => (
  <div className="flex-shrink-0 w-48 group relative">
    <div className="overflow-hidden rounded-lg shadow-md transition-all duration-300 group-hover:shadow-brand-primary/30 transform group-hover:-translate-y-1">
      <img src={song.cover} alt={`${song.title} cover`} className="w-full h-48 object-cover" />
       <button 
        onClick={onPlay}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-brand-primary/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 focus:outline-none focus:ring-2 focus:ring-brand-secondary"
        aria-label={`Play ${song.title}`}
       >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
      </button>
    </div>
    <div className="mt-3 text-center">
      <h3 className="font-bold text-brand-light truncate">{song.title}</h3>
      <p className="text-sm text-brand-accent truncate">{song.artist}</p>
    </div>
  </div>
);


const RecommendedSongs: React.FC<RecommendedSongsProps> = ({ onPlay }) => {
  
  const handlePlay = (song: Song) => {
    onPlay(song, recommendedSongs);
  }

  return (
    <section className="py-20 bg-brand-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-light">Based on Your Recent Listening</h2>
          <p className="mt-4 text-lg text-brand-accent max-w-2xl">Songs you've had on repeat.</p>
        </div>
        
        <div className="flex space-x-6 overflow-x-auto pb-4 -mx-4 px-4">
            {recommendedSongs.map((song) => (
                <SongCard key={song.id} song={song} onPlay={() => handlePlay(song)} />
            ))}
        </div>
      </div>
    </section>
  );
};

export default RecommendedSongs;