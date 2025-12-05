import React, { useEffect, useState } from 'react';

const IntroAnimation = ({ onComplete }) => {
  const [phase, setPhase] = useState('logo'); // logo, text, fadeout
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    // Logo animation phase
    const logoTimer = setTimeout(() => {
      setPhase('text');
    }, 2500);

    // Text animation phase - 10 δευτερόλεπτα
    const textTimer = setTimeout(() => {
      setPhase('fadeout');
    }, 9000);

    // Complete animation - 10 δευτερόλεπτα συνολικά
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 10000);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(textTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    onComplete();
  };

  return (
    <div
      onClick={handleSkip}
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-700 cursor-pointer ${
        phase === 'fadeout' ? 'opacity-0' : 'opacity-100'
      }`}
      style={{
        background: 'linear-gradient(135deg, #0f766e 0%, #0891b2 50%, #06b6d4 100%)',
      }}
    >
      {/* Background Image Overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            imageLoaded ? 'opacity-30' : 'opacity-0'
          }`}
          style={{
            backgroundImage: 'url(/ΡΟΔΟΣ_1.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <img 
          src="/ΡΟΔΟΣ_1.jpg" 
          alt="" 
          className="hidden"
          onLoad={() => setImageLoaded(true)}
        />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full animate-pulse-slow -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full animate-pulse-slower -ml-40 -mb-40" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-white/5 rounded-full animate-pulse -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center">
        {/* Logo animation */}
        <div
          className={`mb-8 transform transition-all duration-1000 ${
            phase === 'logo' ? 'scale-0 rotate-180 opacity-0' : 'scale-100 rotate-0 opacity-100'
          }`}
        >
          <div className="bg-white rounded-3xl p-8 shadow-2xl inline-block">
            <img
              src="/optiki_logo.png"
              alt="Optiki Logo"
              className="h-24 w-auto"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextElementSibling.style.display = 'block';
              }}
            />
            <div style={{ display: 'none' }} className="text-teal-700 font-black text-6xl">
              optiki
            </div>
          </div>
        </div>

        {/* Text animations */}
        <div className="space-y-6 max-w-4xl mx-auto px-8">
          {/* Name */}
          <div
            className={`transform transition-all duration-700 delay-300 ${
              phase === 'logo' ? 'translate-y-10 opacity-0' : 'translate-y-0 opacity-100'
            }`}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-2 tracking-wide" style={{ fontFamily: "'Playfair Display', 'Georgia', serif", letterSpacing: '2px' }}>
              ΔΡΙΜΑΛΑΣ ΗΛ. ΓΕΩΡΓΙΟΣ
            </h1>
          </div>

          {/* Company name */}
          <div
            className={`transform transition-all duration-700 delay-500 ${
              phase === 'logo' ? 'translate-y-10 opacity-0' : 'translate-y-0 opacity-100'
            }`}
          >
            <h2 className="text-3xl font-semibold text-cyan-100 mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Optiki.eu
            </h2>
          </div>

          {/* Decorative line */}
          <div
            className={`transform transition-all duration-700 delay-700 ${
              phase === 'logo' ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'
            }`}
          >
            <div className="h-1 w-48 bg-gradient-to-r from-transparent via-white to-transparent mx-auto rounded-full shadow-lg" />
          </div>

          {/* Personal Description */}
          <div
            className={`transform transition-all duration-700 delay-900 ${
              phase === 'logo' ? 'translate-y-10 opacity-0' : 'translate-y-0 opacity-100'
            }`}
          >
            <p className="text-lg md:text-xl text-white leading-relaxed font-light max-w-3xl mx-auto" style={{ fontFamily: "'Georgia', 'Times New Roman', serif", lineHeight: '1.8' }}>
              Ασχολούμαι επαγγελματικά με τη μελέτη, τον σχεδιασμό και την κατασκευή πληροφοριακών πινακίδων και επιγραφών για κτιριακές εγκαταστάσεις και αστικές εφαρμογές, με έμφαση σε δήμους, δημόσιους φορείς και οργανωμένους χώρους.
            </p>
          </div>

          {/* Mission Statement */}
          <div
            className={`transform transition-all duration-700 delay-1100 ${
              phase === 'logo' ? 'translate-y-10 opacity-0' : 'translate-y-0 opacity-100'
            }`}
          >
            <p className="text-base md:text-lg text-cyan-100 leading-relaxed font-normal max-w-3xl mx-auto" style={{ fontFamily: "'Georgia', 'Times New Roman', serif", lineHeight: '1.8', fontStyle: 'italic' }}>
              Στόχος της δουλειάς μου είναι οι πόλεις να γίνονται πιο ασφαλείς, πιο λειτουργικές και πιο κατανοητές για τον πολίτη και τον επισκέπτη, μέσα από σύγχρονη, ευανάγνωστη και αισθητικά προσεγμένη σήμανση.
            </p>
          </div>
        </div>

        {/* Loading dots */}
        <div
          className={`mt-12 flex justify-center space-x-2 transition-opacity duration-500 ${
            phase === 'fadeout' ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>

      {/* Shine effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full">
          <div
            className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 animate-shine"
            style={{ animation: 'shine 3s ease-in-out infinite' }}
          />
        </div>
      </div>
    </div>
  );
};

export default IntroAnimation;
