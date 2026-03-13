import React from "react";
import { motion } from "motion/react";

interface NavbarProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
  isLoading: boolean;
}

export function Navbar({ onNavClick, isLoading }: NavbarProps) {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={isLoading ? {} : { opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="fixed top-0 left-0 w-full p-6 md:px-12 md:py-6 flex justify-between items-center z-40 bg-white text-[#1A1A1A] shadow-sm"
    >
      <a href="#" onClick={(e) => onNavClick(e, 'top')} className="font-serif text-2xl tracking-tight hover:opacity-70 transition-opacity">DG.</a>
      <div className="hidden md:flex gap-8 font-mono text-xs uppercase tracking-widest">
        <a href="#summary" onClick={(e) => onNavClick(e, '#summary')} className="hover:opacity-70 transition-opacity">Summary</a>
        <a href="#expertise" onClick={(e) => onNavClick(e, '#expertise')} className="hover:opacity-70 transition-opacity">Expertise</a>
        <a href="#works" onClick={(e) => onNavClick(e, '#works')} className="hover:opacity-70 transition-opacity">Works</a>
        <a href="#education" onClick={(e) => onNavClick(e, '#education')} className="hover:opacity-70 transition-opacity">Education</a>
        <a href="#contact" onClick={(e) => onNavClick(e, '#contact')} className="hover:opacity-70 transition-opacity">Contact</a>
      </div>
      <div className="md:hidden font-mono text-xs uppercase tracking-widest">Portfolio '26</div>
    </motion.nav>
  );
}
