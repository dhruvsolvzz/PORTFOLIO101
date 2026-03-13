import React from "react";

export function Footer() {
  return (
    <footer id="contact" className="bg-[#1A1A1A] text-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl md:text-6xl font-serif mb-8">Let's connect.</h2>
          <a href="mailto:dhruvgarg20092@gmail.com" className="text-xl md:text-2xl border-b border-white/30 pb-2 hover:border-white transition-colors">
            dhruvgarg20092@gmail.com
          </a>
        </div>
        <div className="flex flex-col md:items-end justify-end gap-4 font-mono text-sm uppercase tracking-widest text-white/60">
          <a href="https://github.com/dhruvsolvz" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
          <a href="https://www.linkedin.com/in/dhruv-garg-49a836383/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="tel:+917505672625" className="hover:text-white transition-colors">+91 7505672625</a>
        </div>
      </div>
    </footer>
  );
}
