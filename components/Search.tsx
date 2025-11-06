import React, { useState, useMemo } from 'react';
import { songs } from '../data/songs';
import type { Song } from '../types';

interface SearchResultItemProps {
  song: Song;
  onPlay: () => void;
}

const SearchResultItem: React.FC<SearchResultItemProps> = ({ song, onPlay }) => (
  <div className="flex items-center p-4 pl-4 pr-2 space-x-4 rounded-lg hover:bg-brand-elevated transition-colors duration-200 group">
    <img src={song.cover} alt={song.album} className="w-16 h-16 rounded-md object-cover flex-shrink-0" />
    <div className="flex-1 min-w-0">
      <p className="font-bold text-brand-light truncate">{song.title}</p>
      <p className="text-sm text-brand-accent truncate">{song.artist}</p>
    </div>
    <div className="hidden sm:block text-right min-w-0 flex-1">
      <p className="text-sm text-brand-accent truncate">{song.album}</p>
    </div>
    <button
      onClick={(e) => {
        e.stopPropagation();
        onPlay();
      }}
      className="p-2 ml-4 rounded-full bg-brand-primary text-white hover:bg-brand-secondary transition-transform duration-300 ease-in-out hover:scale-110 focus:outline-none focus:ring-2 focus:ring-brand-secondary"
      aria-label={`Play ${song.title}`}
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
    </button>
  </div>
);

interface SearchProps {
  onPlay: (song: Song, queue: Song[]) => void;
}

const Search: React.FC<SearchProps> = ({ onPlay }) => {
  const [query, setQuery] = useState('');

  const filteredSongs = useMemo(() => {
    if (!query.trim()) {
      return [];
    }
    const lowerCaseQuery = query.toLowerCase();
    return songs.filter(song => 
      song.title.toLowerCase().includes(lowerCaseQuery) ||
      song.artist.toLowerCase().includes(lowerCaseQuery) ||
      song.album.toLowerCase().includes(lowerCaseQuery)
    );
  }, [query]);

  const handlePlay = (song: Song) => {
    onPlay(song, filteredSongs);
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[calc(100vh-400px)]">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-light mb-8 text-center">Search</h1>
        <div className="relative mb-8">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
             <svg className="w-6 h-6 text-brand-accent" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Artists, songs, or albums"
            className="w-full pl-12 pr-4 py-4 text-lg bg-brand-elevated border-2 border-transparent rounded-full focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-shadow"
            autoFocus
          />
        </div>

        <div>
          {query.trim() && filteredSongs.length > 0 && (
            <div className="space-y-2 border-t border-gray-200 pt-4">
              <h2 className="text-xl font-bold mb-2 px-4">Results</h2>
              {filteredSongs.map(song => (
                <SearchResultItem key={song.id} song={song} onPlay={() => handlePlay(song)} />
              ))}
            </div>
          )}
          {query.trim() && filteredSongs.length === 0 && (
            <div className="text-center py-10">
              <p className="text-lg font-semibold text-brand-light">No results found for "{query}"</p>
              <p className="text-brand-accent mt-2">Please make sure your words are spelled correctly, or use fewer or different keywords.</p>
            </div>
          )}
           {!query.trim() && (
            <div className="text-center py-10">
              <p className="text-lg font-semibold text-brand-light">Search Dil-e-Nadaan</p>
              <p className="text-brand-accent mt-2">Find your favorite songs, artists, and albums.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Search;