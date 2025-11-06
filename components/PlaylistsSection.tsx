import React from 'react';
import type { Playlist, Song } from '../types';
import { songs } from '../data/songs';

interface PlaylistsSectionProps {
  onPlay: (song: Song, queue: Song[]) => void;
}

const playlists: { definition: Playlist; songs: Song[] }[] = [
  {
    definition: {
      title: 'Bollywood Hits',
      description: 'The biggest tracks from the world of Hindi cinema.',
      cover: 'https://picsum.photos/seed/playlist1/500/500',
    },
    songs: songs.slice(0, 5),
  },
  {
    definition: {
      title: 'Sad Songs',
      description: 'Beautifully melancholic tunes for a rainy day.',
      cover: 'https://picsum.photos/seed/playlist2/500/500',
    },
    songs: songs.slice(5, 10),
  },
  {
    definition: {
      title: 'Workout Beats',
      description: 'High-energy tracks to keep you motivated.',
      cover: 'https://picsum.photos/seed/playlist3/500/500',
    },
    songs: songs.slice(10, 15),
  },
  {
    definition: {
      title: 'Indie India',
      description: 'The best of Indian independent music scene.',
      cover: 'https://picsum.photos/seed/playlist4/500/500',
    },
    songs: songs.slice(15, 20),
  },
];

const PlaylistCard: React.FC<{ playlist: Playlist; onPlay: () => void }> = ({ playlist, onPlay }) => (
  <button onClick={onPlay} className="bg-white p-4 rounded-lg shadow-lg group transition-all duration-300 hover:bg-gray-100 hover:shadow-xl transform hover:-translate-y-1 text-left w-full">
    <div className="relative mb-4">
      <img src={playlist.cover} alt={playlist.title} className="w-full h-auto rounded-md aspect-square object-cover" />
      <div className="absolute bottom-2 right-2 w-12 h-12 bg-brand-primary rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bottom-4 transition-all duration-300 shadow-xl">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
      </div>
    </div>
    <h3 className="font-bold text-brand-light truncate">{playlist.title}</h3>
    <p className="text-sm text-brand-accent truncate">{playlist.description}</p>
  </button>
);

const PlaylistsSection: React.FC<PlaylistsSectionProps> = ({ onPlay }) => {
  const handlePlaylistPlay = (playlistSongs: Song[]) => {
    if (playlistSongs.length > 0) {
      onPlay(playlistSongs[0], playlistSongs);
    }
  };

  return (
    <section className="py-20 bg-brand-elevated">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-light">Playlists for every mood</h2>
          <p className="mt-4 text-lg text-brand-accent max-w-2xl">Crafted by music lovers, for music lovers.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {playlists.map((playlist) => (
            <PlaylistCard 
              key={playlist.definition.title} 
              playlist={playlist.definition} 
              onPlay={() => handlePlaylistPlay(playlist.songs)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlaylistsSection;