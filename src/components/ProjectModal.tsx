import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ExternalLink } from "lucide-react";
import { Project } from "../types";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-white/95 backdrop-blur-sm z-40"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 pointer-events-none">
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="bg-white w-[95vw] max-w-6xl h-[90vh] md:h-[80vh] max-h-[800px] shadow-2xl overflow-hidden pointer-events-auto flex flex-col md:flex-row rounded-2xl"
            >
              <motion.div layoutId={`project-image-${project.id}`} className="w-full h-[40%] md:h-full md:w-1/2 bg-[#F5F5F5] relative shrink-0">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: 0.1, duration: 0.4 }}
                className="w-full h-[60%] md:h-full md:w-1/2 relative bg-white flex flex-col"
              >
                <button 
                  onClick={onClose}
                  className="absolute top-4 right-4 md:top-8 md:right-8 p-2 text-[#1A1A1A]/40 hover:text-[#1A1A1A] transition-colors z-10 bg-white/50 backdrop-blur-sm rounded-full md:bg-transparent md:backdrop-blur-none"
                >
                  <X className="w-6 h-6 stroke-[1.5]" />
                </button>
                <div className="flex-1 overflow-y-auto p-6 md:p-12 lg:p-16">
                  <div className="pt-10 md:pt-0">
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-4 md:mb-6 pr-12 md:pr-16">{project.title}</h3>
                    <p className="text-sm md:text-base lg:text-lg text-[#666666] mb-6 md:mb-8 leading-relaxed font-light">
                      {project.description}
                    </p>
                    <div className="mb-8 md:mb-12">
                      <h4 className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-[#1A1A1A]/50 mb-2 md:mb-3">Tech Stack</h4>
                      <p className="font-medium text-xs md:text-sm">{project.tech}</p>
                    </div>
                    <a 
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-[10px] md:text-xs font-mono uppercase tracking-widest hover:opacity-50 transition-opacity w-fit border-b border-[#1A1A1A] pb-1"
                    >
                      View Project <ExternalLink className="w-3 h-3 md:w-4 md:h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
