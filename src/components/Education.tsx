import React from "react";

export function Education() {
  return (
    <section id="education" className="py-24 md:py-32 border-t border-[#1A1A1A]/20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#1A1A1A]/50 mb-8">04. Education</h2>
        </div>
        <div className="md:col-span-8">
          <div className="flex flex-col md:flex-row md:items-baseline justify-between group border-b border-[#1A1A1A]/10 pb-8">
            <div>
              <h3 className="text-2xl font-serif mb-2">Galgotias College of Engineering and Technology</h3>
              <p className="text-[#666666]">Bachelor of Technology (B.Tech) in Computer Science and Engineering</p>
              <p className="text-[#666666] mt-1">GPA: 7/10</p>
            </div>
            <div className="font-mono text-xs tracking-widest uppercase text-[#1A1A1A]/50 mt-4 md:mt-0">
              Expected May 2026
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
