import React from "react";
import { motion } from "motion/react";

interface HeroProps {
  isLoading: boolean;
}

export function Hero({ isLoading }: HeroProps) {
  const name = "Dhruv Garg";
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.5 }
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100
      }
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 md:px-12 perspective-1000">
      <motion.h1 
        variants={containerVariants}
        initial="hidden"
        animate={isLoading ? "hidden" : "visible"}
        className="text-6xl md:text-8xl lg:text-[10rem] font-serif text-center leading-[1.1] tracking-tighter w-full max-w-7xl mx-auto flex flex-wrap justify-center gap-x-4 md:gap-x-8"
      >
        {name.split(" ").map((word, i) => (
          <span key={i} className="flex overflow-hidden pb-4">
            {Array.from(word).map((letter, j) => (
              <motion.span key={j} variants={childVariants} className="inline-block">
                {letter}
              </motion.span>
            ))}
          </span>
        ))}
      </motion.h1>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isLoading ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="overflow-hidden mt-6 md:mt-10"
      >
        <span className="block font-light italic text-[#666666] text-2xl md:text-4xl lg:text-5xl text-center">
          Computer Science & Engineering
        </span>
      </motion.div>
    </section>
  );
}
