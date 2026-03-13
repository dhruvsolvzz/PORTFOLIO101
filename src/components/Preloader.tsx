import React from "react";
import { motion, AnimatePresence } from "motion/react";

interface PreloaderProps {
  isLoading: boolean;
  progress: number;
}

export function Preloader({ isLoading, progress }: PreloaderProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#1A1A1A] flex flex-col items-center justify-center pointer-events-none"
        >
          <svg className="w-full max-w-2xl h-32 md:h-48 px-6" viewBox="0 0 600 150">
            <motion.text
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="font-serif text-6xl md:text-8xl font-bold"
              fill="transparent"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              initial={{ strokeDasharray: 1500, strokeDashoffset: 1500, fillOpacity: 0 }}
              animate={{ strokeDashoffset: 0, fillOpacity: 1 }}
              transition={{
                strokeDashoffset: { duration: 2.2, ease: "easeInOut" },
                fillOpacity: { duration: 1, delay: 1.2, ease: "easeIn" }
              }}
            >
              Dhruv Garg
            </motion.text>
          </svg>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-4 font-mono text-2xl md:text-3xl font-light text-white/80 tracking-widest"
          >
            {progress}%
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
