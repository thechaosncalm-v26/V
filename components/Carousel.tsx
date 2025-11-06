import React from 'react';
import type { Artist } from '../types';

const artists: Artist[] = [
  {
    name: 'Arijit Singh',
    genre: 'Bollywood Playback',
    image: 'https://picsum.photos/seed/arijit/200/200',
  },
  {
    name: 'Shreya Ghoshal',
    genre: 'Melody Queen',
    image: 'https://picsum.photos/seed/shreya/200/200',
  },
  {
    name: 'Badshah',
    genre: 'Hip Hop / Pop',
    image: 'https://picsum.photos/seed/badshah/200/200',
  },
  {
    name: 'Lata Mangeshkar',
    genre: 'Indian Classical',
    image: 'https://picsum.photos/seed/lata/200/200',
  },
  {
    name: 'Sonu Nigam',
    genre: 'Versatile Virtuoso',
    image: 'https://picsum.photos/seed/sonu/200/200',
  },
   {
    name: 'Neha Kakkar',
    genre: 'Pop / Dance',
    image: 'https://picsum.photos/seed/neha/200/200',
  },
];

const ArtistCard: React.FC<{ artist: Artist }> = ({ artist }) => (
    <div className="flex-shrink-0 w-48 text-center">
        <div className="relative">
            <img src={artist.image} alt={artist.name} className="w-40 h-40 rounded-full mx-auto mb-4 shadow-lg" />
        </div>
        <h3 className="font-bold text-brand-light">{artist.name}</h3>
        <p className="text-sm text-brand-accent">{artist.genre}</p>
    </div>
);


const Carousel: React.FC = () => {
  return (
    <section className="py-20 bg-brand-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-light">Featured Artists</h2>
          <p className="mt-4 text-lg text-brand-accent max-w-2xl mx-auto">Discover the voices that are defining a generation.</p>
        </div>
        
        <div className="flex space-x-6 overflow-x-auto pb-4 -mx-4 px-4">
            {artists.map((artist) => (
                <ArtistCard key={artist.name} artist={artist} />
            ))}
        </div>
      </div>
    </section>
  );
};

export default Carousel;