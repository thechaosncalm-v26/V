import React from 'react';

const CallToAction: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-purple-800 to-brand-primary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
          Ready to start listening?
        </h2>
        <a 
          href="#" 
          className="bg-white text-black font-bold py-4 px-10 rounded-full text-lg transition-transform duration-300 ease-in-out hover:scale-105 shadow-lg uppercase tracking-widest inline-block"
        >
          Get Dil-e-Nadaan Free
        </a>
      </div>
    </section>
  );
};

export default CallToAction;