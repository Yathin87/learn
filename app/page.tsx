'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-purple-900 via-pink-800 to-orange-600 relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob top-0 left-0"></div>
        <div className="absolute w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob top-0 right-0 animation-delay-2000"></div>
        <div className="absolute w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob bottom-0 left-1/2 animation-delay-4000"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          {/* Animated name heading */}
          <div className="space-y-4">
            <h1 className="text-7xl sm:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-purple-200 to-cyan-300 animate-pulse drop-shadow-2xl">
              YATHIN
            </h1>
            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 rounded-full"></div>
          </div>

          {/* Subtitle with glow effect */}
          <p className="text-xl sm:text-3xl font-light text-white/90 tracking-widest">
            Welcome to my digital space
          </p>

          {/* Description */}
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Crafting digital experiences with creativity and passion. Explore my portfolio and discover what I can create for you.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl">
              Get Started
            </button>
            <button className="px-8 py-4 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-bold rounded-full text-lg transition-all duration-300 transform hover:scale-105 border border-white/30 shadow-lg">
              Learn More
            </button>
          </div>

          {/* Floating cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12">
            {[
              { icon: '💡', title: 'Creative', desc: 'Innovative ideas' },
              { icon: '🚀', title: 'Fast', desc: 'Quick delivery' },
              { icon: '✨', title: 'Quality', desc: 'Excellence always' }
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105 cursor-pointer"
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="text-white font-bold text-lg">{item.title}</h3>
                <p className="text-white/70 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 w-full text-center py-6 text-white/60 text-sm backdrop-blur-sm bg-black/10">
        <p>© 2026 Yathin. All rights reserved.</p>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
