import React from "react";
import { motion } from "motion/react";
import { Project } from "../types";

interface WorksProps {
  projects: Project[];
  onProjectSelect: (id: string) => void;
}

export function Works({ projects, onProjectSelect }: WorksProps) {
  return (
    <section id="works" className="py-24 md:py-32 border-t border-[#1A1A1A]/20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16 md:mb-24">
        <div className="md:col-span-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#1A1A1A]/50">03. Selected Works</h2>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {projects.map((project) => (
          <div key={project.id} className="group cursor-pointer transition-transform duration-500 hover:-translate-y-2" onClick={() => onProjectSelect(project.id)}>
            <motion.div
              layoutId={`project-image-${project.id}`}
              className="relative overflow-hidden bg-[#F5F5F5] aspect-[3/4] mb-6 shadow-sm group-hover:shadow-2xl transition-shadow duration-500 rounded-lg"
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="flex flex-col">
              <h3 className="text-2xl font-serif text-[#1A1A1A] mb-2">{project.title}</h3>
              <p className="text-[#666666] font-mono text-xs uppercase tracking-widest">{project.tech}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
