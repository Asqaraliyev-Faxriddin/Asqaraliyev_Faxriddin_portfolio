  'use client';

  import { useEffect, useState } from 'react';

  interface LoadingAnimationProps {
    onComplete: () => void;
  }

  export default function LoadingAnimation({ onComplete }: LoadingAnimationProps) {
    const [visible, setVisible] = useState(true);
    const [startAnimation, setStartAnimation] = useState(false);

    useEffect(() => {
      setStartAnimation(true);

      const endTimer = setTimeout(() => {
        setVisible(false);
        setTimeout(onComplete, 500);
      }, 4000); // "Group" chiqishi uchun vaqtni biroz uzaytirdik

      return () => clearTimeout(endTimer);
    }, [onComplete]);

    const nameLetters = ['F', 'a', 'x', 'r', 'i', 'd', 'd', 'i', 'n'];
    const groupLetters = ['G', 'r', 'o', 'u', 'p'];

    // Animatsiya klasslarini olish funksiyasi (harflar sonidan qat'iy nazar)
    const getAnimationClass = (index: number) => {
      const modes = ['animate-from-left', 'animate-from-top', 'animate-from-right', 'animate-from-bottom'];
      return startAnimation ? modes[index % modes.length] : 'opacity-0';
    };

    return (
      <div
        className={`fixed inset-0 bg-gradient-to-br from-teal-600 via-teal-700 to-teal-800 flex items-center justify-center z-50 transition-opacity duration-500 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex flex-col items-center gap-4">
          {/* Faxriddin qismi */}
          <div className="flex text-5xl md:text-7xl lg:text-8xl font-bold text-white">
            {nameLetters.map((letter, index) => (
              <div
                key={`name-${index}`}
                className={`inline-block ${getAnimationClass(index)} transform hover:scale-110 transition-transform duration-300`}
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animationFillMode: 'forwards',
                  textShadow: '0 0 20px rgba(255,255,255,0.3)'
                }}
              >
                {letter}
              </div>
            ))}
          </div>

          {/* Group qismi - biroz kichikroq va kechroq chiqadi */}
          <div className="flex text-2xl md:text-4xl lg:text-5xl font-light tracking-[0.5em] text-teal-100/80 uppercase">
            {groupLetters.map((letter, index) => (
              <div
                key={`group-${index}`}
                className={`inline-block ${startAnimation ? 'animate-from-bottom' : 'opacity-0'}`}
                style={{
                  // Ism tugagandan keyin boshlanishi uchun delay (ism harflari * 0.1 + 0.5s)
                  animationDelay: `${(nameLetters.length * 0.1) + (index * 0.1) + 0.5}s`,
                  animationDuration: '1s',
                  animationFillMode: 'forwards'
                }}
              >
                {letter}
              </div>
            ))}
          </div>
        </div>

        <style jsx global>{`
          @keyframes from-top {
            from { transform: translateY(-50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          @keyframes from-left {
            from { transform: translateX(-50px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
          @keyframes from-right {
            from { transform: translateX(50px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
          @keyframes from-bottom {
            from { transform: translateY(50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }

          .animate-from-top { animation: from-top 1s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
          .animate-from-left { animation: from-left 1s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
          .animate-from-right { animation: from-right 1s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
          .animate-from-bottom { animation: from-bottom 1s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
        `}</style>
      </div>
    );
  }