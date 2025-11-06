import React from 'react';
import type { Feature } from '../types';

const features: Feature[] = [
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 6l12-3" /></svg>,
    title: 'Discover New Music',
    description: 'Explore curated playlists, new releases, and personalized recommendations tailored just for you.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>,
    title: 'Build Your Library',
    description: 'Save your favorite songs, create endless playlists, and build your personal collection of treasured tracks.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>,
    title: 'Listen Anywhere',
    description: 'Enjoy your music on your phone, tablet, desktop, and other supported devices, online or offline.',
  },
];

const FeatureCard: React.FC<{ feature: Feature }> = ({ feature }) => (
  <div className="bg-brand-elevated p-8 rounded-xl shadow-lg hover:shadow-brand-primary/20 transition-all duration-300 transform hover:-translate-y-2">
    <div className="mb-4">{feature.icon}</div>
    <h3 className="text-xl font-bold text-brand-light mb-2">{feature.title}</h3>
    <p className="text-brand-accent">{feature.description}</p>
  </div>
);


const Features: React.FC = () => {
  return (
    <section className="py-20 bg-brand-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-light">Why you'll love Dil-e-Nadaan</h2>
          <p className="mt-4 text-lg text-brand-accent max-w-2xl mx-auto">The ultimate music experience for every moment.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;