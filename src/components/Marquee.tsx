import React from 'react';

export const Marquee: React.FC = () => {
  const items = [
    { label: "REACT 19", highlight: true },
    { label: "MERN STACK", highlight: false },
    { label: "LARAVEL MVC", highlight: true },
    { label: "FLUTTER & DART", highlight: false },
    { label: "AI STUDY WEB", highlight: true },
    { label: "SHE SHIELD", highlight: false },
    { label: "LUXURY HOTEL MANAGEMENT", highlight: true },
    { label: "FIREBASE FIRESTORE", highlight: false },
    { label: "MONGODB ATLAS", highlight: true },
    { label: ".NET CORE & SQL", highlight: false },
    { label: "MAD CHEESE POS", highlight: true },
    { label: "HIMAGLOW PINK SALT", highlight: false },
    { label: "RESTful APIS", highlight: true },
    { label: "SYSTEMS ARCHITECTURE", highlight: false },
  ];

  return (
    <div className="relative w-full overflow-hidden py-5 bg-dark-850/80 border-y border-white/[0.08] backdrop-blur-md select-none">
      {/* Edge Gradient Fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-dark-900 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-dark-900 to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-marquee space-x-8 items-center">
        {/* Double array for seamless loop */}
        {[...items, ...items].map((item, index) => (
          <div key={index} className="flex items-center space-x-8">
            <span
              className={`font-display text-sm md:text-base font-bold tracking-widest uppercase transition-colors duration-300 ${
                item.highlight
                  ? 'text-white hover:text-blush-400'
                  : 'text-silver-400/80 hover:text-silver-200'
              }`}
            >
              {item.label}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-blush-500/70 shadow-glow-pink"></span>
          </div>
        ))}
      </div>
    </div>
  );
};
