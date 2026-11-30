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
    <section id="skills" className="py-10 sm:py-12 md:py-14 relative overflow-hidden">
      
      {/* Background Soft Glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-500/5 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/5 dark:bg-purple-600/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <RevealOnScroll direction="up">
          <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-6">
            <div className="theme-pill mb-2">
              <Sparkles size={12} className="text-blue-600 mr-1" />
              <span className="font-bold tracking-wider uppercase text-[11px] text-blue-600 dark:text-blue-400">
                Technical Expertise
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--text-heading)] tracking-tight mb-2">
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
          <div className="flex items-center justify-start sm:justify-center gap-1.5 sm:gap-2 mb-5 sm:mb-7 overflow-x-auto pb-1 scrollbar-none px-1">
            {techStackCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/25'
                    : 'bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </RevealOnScroll>

        {/* Compact Cardless Technology Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-x-2 gap-y-3 sm:gap-x-3 sm:gap-y-4 max-w-6xl mx-auto">
          {filteredTech.map((tech, idx) => (
            <RevealOnScroll key={tech.name + idx} delay={(idx % 12) * 20} direction="up">
              <div className="flex flex-col items-center justify-start text-center py-1 px-1 group cursor-default">
                
                {/* Tech Icon */}
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-100/80 dark:bg-slate-800/70 flex items-center justify-center mb-1.5 group-hover:scale-110 transition-transform flex-shrink-0">
                  <TechIcon name={tech.name} size={22} />
                </div>

                {/* Tech Name */}
                <span className="text-[11px] sm:text-xs font-semibold text-[var(--text-heading)] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight line-clamp-2">
                  {tech.name}
                </span>

              </div>
            </RevealOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
}
