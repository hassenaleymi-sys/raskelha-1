export default function Logo({ size = 'md', showText = true, textColorClass = 'text-teal-950' }: { size?: 'sm' | 'md' | 'lg', showText?: boolean, textColorClass?: string }) {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-13 h-13',
    lg: 'w-20 h-20'
  };

  return (
    <div className="flex items-center gap-3">
      {/* Modern Turquoise Leaf + Recycling Loop Logo */}
      <div className={`relative rounded-2xl bg-white ${sizeClasses[size]} flex items-center justify-center shadow-md shadow-teal-500/10 select-none overflow-hidden shrink-0 border border-teal-100`}>
        <svg viewBox="0 0 100 100" className="w-full h-full p-1.5">
          {/* Gradient definitions for vibrant turquoise/teal look */}
          <defs>
            <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#0d9488" />
            </linearGradient>
            <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>

          {/* Infinite-style recycling loop */}
          <path 
            d="M30 50 C30 35, 45 30, 50 35 C55 40, 60 60, 70 50 C80 40, 70 20, 50 20 C25 20, 15 40, 15 60 C15 75, 30 85, 50 85 C65 85, 85 75, 85 50 C85 30, 65 15, 50 15" 
            fill="none" 
            stroke="url(#logoGrad)" 
            strokeWidth="10" 
            strokeLinecap="round" 
          />

          {/* Turquoise stylized leaf in the center representing nature and tech */}
          <path 
            d="M50 35 C38 45, 38 60, 50 70 C62 60, 62 45, 50 35 Z" 
            fill="url(#accentGrad)" 
            opacity="0.95"
          />

          {/* Center leaf vein */}
          <path 
            d="M50 40 V65" 
            stroke="#ffffff" 
            strokeWidth="3" 
            strokeLinecap="round" 
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col text-right">
          <span className={`font-black text-2xl tracking-tight leading-none ${textColorClass}`} style={{ fontFamily: 'Cairo, sans-serif' }}>
            رَسْكِلْهَا
          </span>
          <span className={`text-[10px] font-black tracking-wider mt-1 uppercase ${textColorClass === 'text-white' ? 'text-white/80' : 'text-teal-600'}`}>
            Raskelha Tunisia
          </span>
        </div>
      )}
    </div>
  );
}

