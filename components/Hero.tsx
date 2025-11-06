import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[calc(100vh-80px)] min-h-[600px] flex items-center justify-center text-center text-brand-light overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://picsum.photos/id/1015/1920/1080"
          alt="Vibrant Music Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white bg-opacity-40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent"></div>
      </div>

      <div className="relative z-10 p-4">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-4 tracking-tighter text-brand-light">
          Music for your heart.
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto text-brand-accent mb-8">
          Millions of songs and podcasts. No credit card needed.
        </p>
        <div className="flex justify-center">
          <a href="#" className="bg-brand-primary hover:bg-brand-secondary text-white font-bold py-4 px-10 rounded-full text-lg transition-transform duration-300 ease-in-out hover:scale-105 shadow-lg shadow-brand-primary/20 uppercase tracking-widest">
            Get Dil-e-Nadaan Free
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;