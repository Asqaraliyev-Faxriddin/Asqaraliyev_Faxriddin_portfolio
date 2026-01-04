"use client"

import { Hammer } from "lucide-react"

interface HammerLoaderProps {
  size?: number
  className?: string
  fullScreen?: boolean
  text?: string
  showText?: boolean
}

export default function HammerLoader({
  size = 60,
  className = "",
  fullScreen = false,
  text = "Yuklanmoqda...",
  showText = false
}: HammerLoaderProps) {
  
  const hammerContent = (
    <div className="flex flex-col items-center justify-center gap-8">
      {/* Animatsiyalar uchun yagona Style tegi */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes hammerStrike {
          0%, 80%, 100% { transform: rotate(-25deg) translateY(-15px); }
          15%, 25% { transform: rotate(5deg) translateY(8px); }
        }
        @keyframes nailDrive {
          0%, 80%, 100% { transform: translateX(-50%) translateY(0px); }
          15%, 25% { transform: translateX(-50%) translateY(4px); }
        }
        @keyframes impactFlash {
          0%, 10%, 30%, 100% { opacity: 0; transform: translateX(-50%) scale(0.8); }
          15%, 25% { opacity: 1; transform: translateX(-50%) scale(1.2); }
        }
      `}} />

      <div className="relative flex flex-col items-center" style={{ width: size * 1.5, height: size * 2 }}>
        {/* Bolg'a */}
        <div 
          className="relative flex justify-center"
          style={{
            animation: 'hammerStrike 2s ease-in-out infinite',
            transformOrigin: 'bottom center'
          }}
        >
          <Hammer className="text-white" size={size * 1.2} strokeWidth={1.5} />
        </div>

        {/* Mix (Nail) */}
        <div 
          className="bg-white absolute bottom-0"
          style={{
            width: size * 0.05,
            height: size * 0.7,
            borderRadius: '3px',
            left: '75%',
            transform: 'translateX(-50%)',
            animation: 'nailDrive 2s ease-in-out infinite'
          }}
        >
          <div className="bg-white absolute top-0 left-1/2 -translate-x-1/2"
            style={{
              width: size * 0.12,
              height: size * 0.06,
              borderRadius: '3px',
              marginTop: `-${size * 0.03}px`
            }}
          />
        </div>

        {/* Urish effekti */}
        <div 
          className="bg-white/30 rounded-full absolute"
          style={{
            width: size * 0.3,
            height: size * 0.1,
            bottom: `${size * 0.7}px`,
            left: '75%',
            transform: 'translateX(-50%)',
            animation: 'impactFlash 2s ease-in-out infinite'
          }}
        />
      </div>
      
      {showText && (
        <p className="text-white font-medium animate-pulse text-center" style={{ fontSize: size * 0.3 }}>
          {text}
        </p>
      )}
    </div>
  )

  return (
    <div className={fullScreen 
      ? `fixed inset-0 bg-[#2b7d78] flex items-center justify-center z-[9999]` 
      : `relative ${className}`
    }>
      {hammerContent}
    </div>
  )
}