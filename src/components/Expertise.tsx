import React from "react";
import { Skill } from "../types";

interface ExpertiseProps {
  skills: Skill[];
}

export function Expertise({ skills }: ExpertiseProps) {
  return (
    <section id="expertise" className="py-24 md:py-32 border-t border-[#1A1A1A]/20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#1A1A1A]/50 mb-8">02. Expertise</h2>
        </div>
        <div className="md:col-span-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-16 gap-x-8">
            {skills.map((skill, idx) => (
              <div key={idx} className="group">
                <h3 className="text-xl font-serif mb-6 border-b border-[#1A1A1A]/10 pb-4">{skill.name}</h3>
                <ul className="space-y-3">
                  {skill.tools.map(tool => (
                    <li key={tool} className="text-sm text-[#666666] flex items-center gap-3">
                      <span className="w-1 h-1 rounded-full bg-[#1A1A1A]/30" />
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
