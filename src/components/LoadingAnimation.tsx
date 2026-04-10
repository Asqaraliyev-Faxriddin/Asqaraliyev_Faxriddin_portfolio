"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingAnimationProps {
  onComplete: () => void;
}

export default function LoadingAnimation({
  onComplete,
}: LoadingAnimationProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 600);
    }, 2800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-900 dark:from-gray-900 dark:via-gray-800 dark:to-emerald-950"
        >
          {/* Background glow orbs */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-300/15 rounded-full blur-3xl"
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <div className="relative flex flex-col items-center gap-4">
            {/* Main letters: A & F */}
            <div className="flex items-center gap-2">
              {/* "A" letter */}
              <motion.div
                initial={{ opacity: 0, x: -80, rotateY: -90 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{
                  duration: 0.8,
                  ease: [0.175, 0.885, 0.32, 1.275],
                }}
                className="relative"
              >
                <motion.span
                  className="text-7xl md:text-9xl font-black text-white"
                  animate={{
                    textShadow: [
                      "0 0 20px rgba(255,255,255,0.3)",
                      "0 0 60px rgba(52,211,153,0.6)",
                      "0 0 20px rgba(255,255,255,0.3)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    filter: "drop-shadow(0 0 30px rgba(52,211,153,0.4))",
                  }}
                >
                  A
                </motion.span>
              </motion.div>

              {/* Dot separator */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.4, ease: "backOut" }}
                className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-emerald-300 mb-4"
                style={{
                  boxShadow: "0 0 20px rgba(110,231,183,0.6)",
                }}
              />

              {/* "F" letter */}
              <motion.div
                initial={{ opacity: 0, x: 80, rotateY: 90 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.2,
                  ease: [0.175, 0.885, 0.32, 1.275],
                }}
                className="relative"
              >
                <motion.span
                  className="text-7xl md:text-9xl font-black text-white"
                  animate={{
                    textShadow: [
                      "0 0 20px rgba(255,255,255,0.3)",
                      "0 0 60px rgba(52,211,153,0.6)",
                      "0 0 20px rgba(255,255,255,0.3)",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                  style={{
                    filter: "drop-shadow(0 0 30px rgba(52,211,153,0.4))",
                  }}
                >
                  F
                </motion.span>
              </motion.div>
            </div>

            {/* Subtitle text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="text-emerald-100/70 text-sm md:text-base tracking-[0.3em] uppercase font-light"
            >
              Portfolio
            </motion.p>

            {/* Loading bar */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "120px" }}
              transition={{ delay: 1, duration: 1.5, ease: "easeInOut" }}
              className="h-0.5 bg-gradient-to-r from-transparent via-emerald-300 to-transparent rounded-full mt-2"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}