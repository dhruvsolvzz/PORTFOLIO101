import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Lenis from "lenis";

import { skills, projects } from "./data";
import { Preloader } from "./components/Preloader";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Summary } from "./components/Summary";
import { Expertise } from "./components/Expertise";
import { Works } from "./components/Works";
import { Education } from "./components/Education";
import { Footer } from "./components/Footer";
import { ProjectModal } from "./components/ProjectModal";

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize Lenis for smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Lock scrolling when project modal is open
  useEffect(() => {
    if (selectedProject) {
      lenisRef.current?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = "";
    }
  }, [selectedProject]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetId);
    }
  };

  // Preloader Counter Logic
  useEffect(() => {
    const duration = 2500; // 2.5 seconds
    const interval = 20;
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const easeOutProgress = Math.min(100, Math.floor((1 - Math.pow(1 - currentStep / steps, 3)) * 100));
      setProgress(easeOutProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => setIsLoading(false), 400); // Wait a beat at 100%
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const activeProject = projects.find(p => p.id === selectedProject) || null;

  return (
    <>
      <Preloader isLoading={isLoading} progress={progress} />

      <Navbar onNavClick={handleNavClick} isLoading={isLoading} />

      <motion.div
        initial={{ scale: 1.3, filter: "blur(15px)", opacity: 0 }}
        animate={isLoading ? {} : { scale: 1, filter: "blur(0px)", opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-screen bg-white text-[#1A1A1A] font-sans selection:bg-[#1A1A1A] selection:text-white"
      >
        <Hero isLoading={isLoading} />

        <main className="max-w-7xl mx-auto px-6 md:px-12 pb-32">
          <Summary />
          <Expertise skills={skills} />
          <Works projects={projects} onProjectSelect={setSelectedProject} />
          <Education />
        </main>

        <Footer />
      </motion.div>

      <ProjectModal 
        project={activeProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </>
  );
}
