import React, { useState } from 'react';
import { allTechnologies, techStackCategories } from '../data/portfolioData';
import { TechIcon } from './TechIcons';
import RevealOnScroll from './common/RevealOnScroll';
import { Sparkles } from 'lucide-react';

export default function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredTech = activeCategory === 'All'
    ? allTechnologies
    : allTechnologies.filter(t => t.category === activeCategory);

  return (
    <section id="skills" className="py-20 md:py-28 relative overflow-hidden">
      
      {/* Background Soft Glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-500/5 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/5 dark:bg-purple-600/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <RevealOnScroll direction="up">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <div className="theme-pill mb-3">
              <Sparkles size={12} className="text-blue-600 mr-1" />
              <span className="font-bold tracking-wider uppercase text-[11px] text-blue-600 dark:text-blue-400">
                Technical Expertise
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--text-heading)] tracking-tight mb-3">
              Software Engineering{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 bg-clip-text text-transparent">
                Tech Stack
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-body)] max-w-2xl mx-auto">
              A comprehensive list of programming languages, frameworks, databases, security protocols, cloud infrastructure, and core computer science competencies.
            </p>
          </div>
        </RevealOnScroll>

        {/* Filter Categories Bar */}
        <RevealOnScroll direction="up" delay={80}>
          <div className="flex items-center justify-start sm:justify-center gap-2 mb-10 sm:mb-12 overflow-x-auto pb-3 pt-1 scrollbar-none px-2">
            {techStackCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-[1.02]'
                    : 'bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </RevealOnScroll>

        {/* Serial-Wise Technology Tiles Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 max-w-6xl mx-auto">
          {filteredTech.map((tech, idx) => (
            <RevealOnScroll key={tech.name + idx} delay={(idx % 12) * 25} direction="up">
              <div className="flex flex-col items-center justify-center text-center p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800/90 shadow-xs hover:shadow-lg hover:border-blue-500/50 hover:-translate-y-1 transition-all duration-300 group cursor-default h-full min-h-[110px] sm:min-h-[120px]">
                
                {/* Tech Icon Container */}
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform flex-shrink-0">
                  <TechIcon name={tech.name} size={24} />
                </div>

                {/* Tech Name */}
                <span className="text-xs font-bold text-[var(--text-heading)] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight line-clamp-2 px-1">
                  {tech.name}
                </span>

                {/* Domain Category Label */}
                <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500 mt-1 line-clamp-1">
                  {tech.category}
                </span>

              </div>
            </RevealOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
}
