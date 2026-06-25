import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ==========================================
// CONTENT MANAGEMENT
// These are the exact file names you need!
// ==========================================
const USER_ASSETS = {
  // Intro Animation (Must be in 'public' folder)
  introVideo: "/Netflix_Intro_Template_V1.mp4.mp4",
  
  // Navigation Logo (Must be in 'public/assets')
  navLogo: "/assets/custom-logo.png",
  
  // Featured Hero Section (Must be in 'public/assets')
  featuredVideo: "/assets/featured-video.mp4",
  featuredPoster: "/assets/featured-poster.jpg", // The photo before the video plays
  featuredTitle: "Happiest Birthday", // You can change this text!
  
  // Media Carousel ("My Collection")
  cards: [
    {
      id: 1,
      title: "Dexter", 
      poster: "/assets/card1-poster.jpg", 
      previewVideo: "/assets/card1-preview.mp4", 
      fallbackColor: "bg-red-900/40"
    },
    {
      id: 2,
      title: "Birthday",
      poster: "/assets/card2-poster.jpg",
      previewVideo: "/assets/card2-preview.mp4",
      fallbackColor: "bg-blue-900/40"
    },
    {
      id: 3,
      title: "boi",
      poster: "/assets/card3-poster.jpg",
      previewVideo: "/assets/card3-preview.mp4",
      fallbackColor: "bg-green-900/40"
    },
    {
      id: 4,
      title: "hahahaha",
      poster: "/assets/card4-poster.jpg",
      previewVideo: "/assets/card4-preview.mp4",
      fallbackColor: "bg-amber-900/40"
    }
  ]
};

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="bg-[#141414] min-h-screen w-screen overflow-hidden text-white font-sans selection:bg-red-600">
      <AnimatePresence mode="wait">
        {showIntro ? (
          <motion.div
            key="intro"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-[100] bg-black flex items-center justify-center"
          >
            <video
              src={USER_ASSETS.introVideo}
              autoPlay
              muted
              playsInline
              onEnded={() => setShowIntro(false)}
              className="w-full h-full object-cover"
              onError={() => setShowIntro(false)}
            />
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="w-full h-screen relative overflow-hidden"
          >
            <MainHomeScreen />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ==========================================
// MAIN HOMEPAGE
// ==========================================
function MainHomeScreen() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative w-full h-full">
      {/* 1. TOP NAVIGATION BAR */}
      <nav 
        className={`fixed top-0 w-full px-12 py-5 flex items-center justify-between z-50 transition-colors duration-500 ${
          isScrolled ? 'bg-[#141414]' : 'bg-gradient-to-b from-black/80 to-transparent'
        }`}
      >
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-2 cursor-pointer">
            <img 
              src={USER_ASSETS.navLogo} 
              alt="Logo" 
              className="h-8 w-auto object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const fallbackText = document.createElement('span');
                fallbackText.className = 'text-red-600 font-bold text-base md:text-2xl tracking-widest cursor-pointer';
                fallbackText.innerText = 'Happiest Birthday Amisha';
                e.currentTarget.parentElement.insertBefore(fallbackText, e.currentTarget.nextSibling);
              }}
            />

            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 text-red-500" fill="currentColor" aria-hidden="true">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 4 4 6.5 4 8.24 4 9.91 4.81 11 6.09 12.09 4.81 13.76 4 15.5 4 18 4 20 6 20 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>

          <ul className="flex gap-5 text-sm font-medium text-gray-200 hidden md:flex">
            <li className="text-white cursor-pointer font-bold">Home</li>
            <li className="cursor-pointer hover:text-gray-400 transition">Shows</li>
            <li className="cursor-pointer hover:text-gray-400 transition">Movies</li>
            <li className="cursor-pointer hover:text-gray-400 transition">Games</li>
            <li className="cursor-pointer hover:text-gray-400 transition">New & Popular</li>
            <li className="cursor-pointer hover:text-gray-400 transition">My List</li>
            <li className="cursor-pointer hover:text-gray-400 transition">Browse by Languages</li>
          </ul>
        </div>

        <div className="flex items-center gap-6">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white cursor-pointer"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <div className="relative cursor-pointer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold px-1.5 rounded-full">4</span>
          </div>
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center overflow-hidden">
               <img src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-white group-hover:rotate-180 transition-transform duration-300"><polyline points="6 9 12 15 18 9"/></svg>
          </div>
        </div>
      </nav>

      {/* 2. FEATURED HERO SECTION */}
      <div className="absolute inset-0 w-full h-full">
        <video
          src={USER_ASSETS.featuredVideo}
          poster={USER_ASSETS.featuredPoster}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover bg-zinc-900"
        />
        
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/90 via-[#141414]/40 to-transparent w-[90%] md:w-[70%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/20 to-transparent h-[100%] top-0" />
      </div>

      <div className="absolute top-[30%] left-6 md:left-12 z-40 max-w-2xl">
        <h1 
          className="text-5xl md:text-7xl font-serif font-bold mb-6 text-white tracking-widest drop-shadow-2xl"
          style={{ textShadow: "2px 2px 10px rgba(0,0,0,0.8)" }}
        >
          {USER_ASSETS.featuredTitle}
        </h1>
        
        <div className="flex gap-4 mt-8">
          <button className="bg-white text-black px-6 md:px-8 py-2 md:py-2.5 rounded font-bold text-base md:text-lg flex items-center gap-2 hover:bg-white/80 transition shadow-lg">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path d="M8 5v14l11-7z"/></svg> Play
          </button>
          <button className="bg-gray-500/60 text-white px-6 md:px-8 py-2 md:py-2.5 rounded font-bold text-base md:text-lg flex items-center gap-2 hover:bg-gray-500/40 transition shadow-lg backdrop-blur-sm">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 md:w-6 md:h-6"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg> More Info
          </button>
        </div>
      </div>

      {/* 3. MEDIA CAROUSEL (My Collection) */}
      <div className="absolute bottom-6 w-full px-6 md:px-12 z-50">
        <h2 className="text-[#e5e5e5] text-lg md:text-xl font-bold mb-3 hover:text-white transition cursor-pointer">
          My Collection
        </h2>
        
        <div className="flex gap-2 w-full">
          {USER_ASSETS.cards.map((card, index) => (
            <MediaCard key={card.id} card={card} index={index} total={USER_ASSETS.cards.length} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MEDIA CARD COMPONENT
// ==========================================
function MediaCard({ card, index, total }) {
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [vidError, setVidError] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    timeoutRef.current = setTimeout(() => {
      setIsHovered(true);
    }, 400); 
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsHovered(false);
  };

  const getOriginClass = () => {
    if (index === 0) return 'origin-bottom-left';
    if (index === total - 1) return 'origin-bottom-right';
    return 'origin-bottom';
  };

  return (
    <div 
      className={`relative w-1/4 aspect-[16/9] z-10 ${isHovered ? '!z-50' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        className={`absolute w-full h-full bg-transparent rounded-md shadow-xl transition-all duration-300 ease-out flex flex-col overflow-hidden ${
          isHovered ? `scale-150 ${getOriginClass()} -translate-y-4 shadow-2xl shadow-black ring-1 ring-zinc-700` : 'scale-100'
        }`}
      >
        <div className="w-full relative bg-zinc-800" style={{ paddingBottom: '56.25%' }}>
          {!isHovered ? (
            imgError ? (
              <div className={`absolute inset-0 w-full h-full flex items-center justify-center ${card.fallbackColor} rounded-md`}>
                 <span className="text-white/50 font-bold text-xs md:text-sm text-center px-4">Upload<br/>{card.poster}</span>
              </div>
            ) : (
              <img 
                src={card.poster} 
                alt={card.title} 
                className="absolute inset-0 w-full h-full object-cover rounded-md"
                onError={() => setImgError(true)}
              />
            )
          ) : (
            vidError ? (
              imgError ? (
                 <div className={`absolute inset-0 w-full h-full flex items-center justify-center ${card.fallbackColor} rounded-t-md`}>
                    <span className="text-white/50 font-bold text-xs md:text-sm text-center px-4">Upload<br/>{card.previewVideo}</span>
                 </div>
              ) : (
                 <img 
                    src={card.poster} 
                    alt={card.title} 
                    className="absolute inset-0 w-full h-full object-cover rounded-t-md"
                    onError={() => setImgError(true)}
                 />
              )
            ) : (
              <video
                src={card.previewVideo}
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover rounded-t-md"
                onError={() => setVidError(true)}
              />
            )
          )}
        </div>
      </div>
    </div>
  );
}