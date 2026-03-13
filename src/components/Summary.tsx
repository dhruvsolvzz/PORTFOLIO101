import React from "react";

export function Summary() {
  return (
    <section id="summary" className="py-24 md:py-32 border-t border-[#1A1A1A]/20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#1A1A1A]/50 mb-8">01. Summary</h2>
        </div>
        <div className="md:col-span-8">
          <p className="text-2xl md:text-4xl font-serif leading-snug text-[#1A1A1A]">
            I am a Computer Science and Engineering student driven by a passion for building scalable, user-centric web applications. With a strong foundation in full-stack development and a meticulous approach to problem-solving, I thrive on transforming complex challenges into elegant, high-performance digital experiences. I am highly adaptable, an eager learner, and dedicated to crafting clean, maintainable code.
          </p>
        </div>
      </div>
    </section>
  );
}
