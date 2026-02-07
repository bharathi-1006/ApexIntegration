import React from 'react';

interface HeaderProps {
  isLoggedIn: boolean;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ isLoggedIn, onLogout }) => {
  return (
    <header className="bg-slate-950/80 backdrop-blur-md border-b border-cyan-500/20 sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center group cursor-pointer">
            <div className="relative">
                <div className="absolute inset-0 bg-cyan-500 blur-lg opacity-20 group-hover:opacity-50 transition-opacity duration-500"></div>
                <img 
                    src="/components/apex.png" 
                    alt="APEX HQ Badge" 
                    className="h-10 w-auto object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform duration-300 z-10 relative"
                    onError={(e) => {
                        e.currentTarget.style.display = 'none'; 
                        e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    }} 
                />
                <svg className="hidden h-9 w-9 text-cyan-400 z-10 relative animate-pulse" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 0 0 .374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.352-.272-2.636-.759-3.803a.75.75 0 0 0-.722-.516l-.043.003a11.21 11.21 0 0 1-7.71-3.265ZM12 4.043c1.942 1.487 4.316 2.376 6.758 2.54 1.396 6.307-2.31 11.66-6.758 13.067C7.568 18.243 3.862 12.89 5.258 6.583 7.691 6.42 10.06 5.53 12 4.043Z" clipRule="evenodd" />
                </svg>
            </div>
            <div className="ml-3 flex flex-col">
                <span className="text-xl font-black text-white tracking-[0.2em] group-hover:text-cyan-400 transition-colors uppercase italic leading-none">
                APEX<span className="text-cyan-500">HQ</span>
                </span>
                <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono group-hover:text-slate-300">
                    Neural Surveillance Grid
                </span>
            </div>
          </div>
          
          {/* Scrolling Ticker for Futuristic Feel */}
          <div className="hidden md:flex flex-1 mx-8 overflow-hidden h-6 items-center bg-slate-900/50 rounded border border-white/5">
            <div className="whitespace-nowrap animate-marquee text-[10px] font-mono text-cyan-600 uppercase">
                /// SYSTEM STATUS: ONLINE /// THREAT LEVEL: LOW /// SENTINEL NODES: 4,028 ACTIVE /// AI CORE: STABLE /// WEATHER: CLEAR /// CONNECTED TO: ASIA-SOUTH-1
            </div>
          </div>

          <div className="flex items-center gap-4">
            {isLoggedIn && (
                <div className="hidden sm:flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-[10px] font-bold text-emerald-500 tracking-widest uppercase">Secure</span>
                </div>
            )}

            {isLoggedIn && (
                <button
                onClick={onLogout}
                className="group relative px-5 py-2 overflow-hidden rounded-full bg-red-900/20 text-red-500 border border-red-500/30 shadow-[0_0_15px_rgba(220,38,38,0.2)] hover:shadow-[0_0_25px_rgba(220,38,38,0.5)] transition-all duration-300"
                >
                <div className="absolute inset-0 w-0 bg-red-600 transition-all duration-[250ms] ease-out group-hover:w-full opacity-20"></div>
                <span className="relative text-xs font-black uppercase tracking-widest">Disconnect</span>
                </button>
            )}
          </div>
        </div>
      </nav>
      <style>{`
        .animate-marquee {
            animation: marquee 20s linear infinite;
        }
        @keyframes marquee {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
        }
      `}</style>
    </header>
  );
};

export default Header;