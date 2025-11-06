import type { ReactElement } from 'react';

export interface Artist {
  name: string;
  genre: string;
  image: string;
}

export interface Feature {
  icon: ReactElement;
  title: string;
  description: string;
}

export interface Playlist {
  title: string;
  description: string;
  cover: string;
}

export interface LyricLine {
  time: number;
  text: string;
}

export interface Song {
  id: number;
  title: string;
  artist: string;
  album: string;
  cover: string;
  url: string;
  lyrics?: LyricLine[];
}