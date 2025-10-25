import React, { useState } from 'react';

export default function DogBreederWebsite() {
  const pairs = [
    {
      id: 1,
      name: 'Sire & Dam 1',
      description: 'AKC registered. Health tested. Proven lineage.',
      puppies: ['Puppy A', 'Puppy B']
    },
    {
      id: 2,
      name: 'Sire & Dam 2',
      description: 'Champion bloodlines. Friendly temperament.',
      puppies: ['Puppy C', 'Puppy D']
    }
  ];

  const [currentPair, setCurrentPair] = useState(0);

  const nextPair = () => setCurrentPair((currentPair + 1) % pairs.length);
  const prevPair = () => setCurrentPair((currentPair - 1 + pairs.length) % pairs.length);

  return (
    <>
      {/* Parallax Background Layer */}
      <div className="fixed top-0 left-0 w-full h-full z-0 overflow-hidden">
        <div
          className="absolute w-full h-full animate-float-paws"
          style={{
            backgroundImage: "url('https://www.transparenttextures.com/patterns/paw-print.png')",
            backgroundAttachment: 'fixed',
            backgroundSize: '200px 200px',
            backgroundRepeat: 'repeat',
            opacity: 0.04,
            zIndex: -1
          }}
        ></div>
      </div>

      <style>{`
        @keyframes floatPaws {
          0% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0); }
        }
        .animate-float-paws {
          animation: floatPaws 10s ease-in-out infinite;
        }
      `}</style>

      <div className="bg-gray-950 text-white font-sans relative">
        {/* Hero Section */}
        <section className="relative z-10 bg-gradient-to-br from-purple-900 via-gray-900 to-black text-center py-32 px-6">
          <div className="max-w-3xl mx-auto animate-fade-in">
            <h1 className="text-6xl font-bold text-yellow-300 tracking-wide mb-6">[Kennel Name]</h1>
            <p className="text-2xl text-gray-200 mb-8">Champion-Bloodline [Breed] Puppies – Raised with Love</p>
            <button className="px-8 py-3 bg-yellow-400 text-black font-semibold rounded-full shadow-lg hover:bg-yellow-300 transition-all hover:scale-105">View Available Puppies</button>
          </div>
        </section>

        {/* About Section */}
        <section className="py-24 px-6 max-w-4xl mx-auto text-center bg-gradient-to-b from-gray-950 to-gray-900 relative z-10">
          <h2 className="text-4xl font-semibold mb-6 text-yellow-300">About Us</h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            [Kennel Name] is a small, family-run breeder specializing in [Breed]. We focus on health,
            temperament, and socialization to ensure every puppy is ready for a lifelong home.
          </p>
          <div className="mt-10 h-px bg-gray-700 w-1/2 mx-auto opacity-40"></div>
        </section>

        {/* Gallery Section */}
        <section className="py-24 px-6 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-950 relative z-10">
          <h2 className="text-4xl font-semibold mb-12 text-center text-yellow-300">Our Breeding Pairs & Litters</h2>
          <div className="max-w-5xl mx-auto text-center">
            <div className="p-8 mb-12 rounded-2xl bg-gray-900 shadow-xl backdrop-blur-md">
              <div className="h-56 bg-purple-800 mb-6 rounded-xl flex items-center justify-center text-yellow-200 text-xl shadow-inner">
                {pairs[currentPair].name} Image
              </div>
              <h3 className="text-3xl font-medium text-white mb-2">{pairs[currentPair].name}</h3>
              <p className="text-md text-gray-400 mb-8">{pairs[currentPair].description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {pairs[currentPair].puppies.map((puppy, index) => (
                  <div key={index} className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-md hover:shadow-yellow-400/20 transition-all hover:scale-105">
                    <div className="h-36 bg-yellow-100 mb-4 rounded flex items-center justify-center text-gray-800 font-semibold">{puppy} Image</div>
                    <h4 className="text-xl font-semibold text-white mb-1">{puppy}</h4>
                    <p className="text-sm text-gray-400">Born to {pairs[currentPair].name}</p>
                    <p className="text-sm text-yellow-300 mt-2 italic">Price: [Insert Price Here]</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center space-x-8">
              <button onClick={prevPair} className="px-6 py-2 bg-purple-700 text-yellow-100 rounded-full hover:bg-purple-800 transition-all">&#8592; Prev</button>
              <button onClick={nextPair} className="px-6 py-2 bg-purple-700 text-yellow-100 rounded-full hover:bg-purple-800 transition-all">Next &#8594;</button>
            </div>
          </div>
        </section>

        {/* Application Form */}
        <section className="bg-gradient-to-b from-gray-950 via-gray-900 to-gray-800 py-24 px-6 relative z-10">
          <h2 className="text-4xl font-semibold mb-10 text-center text-yellow-300">Puppy Application</h2>
          <form className="max-w-2xl mx-auto space-y-6 bg-gray-800 p-10 rounded-2xl shadow-2xl">
            <input className="w-full p-3 border border-gray-600 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400" placeholder="Full Name" />
            <input className="w-full p-3 border border-gray-600 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400" placeholder="Email Address" />
            <input className="w-full p-3 border border-gray-600 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400" placeholder="Phone Number" />
            <textarea className="w-full p-3 border border-gray-600 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400" placeholder="Tell us why you're a good fit for one of our puppies"></textarea>
            <button type="submit" className="w-full py-3 bg-yellow-400 text-black font-semibold rounded-full hover:bg-yellow-300 transition-all shadow-lg hover:scale-105">Submit Application</button>
          </form>
        </section>

        {/* Testimonials */}
        <section className="py-20 px-6 max-w-4xl mx-auto text-center bg-gray-950 relative z-10">
          <h2 className="text-4xl font-semibold mb-8 text-yellow-300">Happy Families</h2>
          <p className="text-lg text-gray-400">[Testimonials from previous puppy buyers]</p>
        </section>

        {/* Footer */}
        <footer className="bg-black text-yellow-200 text-center py-8 relative z-10">
          <p>Contact us: [email@example.com] | Follow us: [Instagram/Facebook]</p>
        </footer>
      </div>
    </>
  );
}
