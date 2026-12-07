import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Monitor, Database, Gauge, Terminal, CheckCircle2, Building2, MapPin, Calendar } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function WorkExperience({ onOpenResume }) {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          {
            opacity: 0,
            y: 40,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-14 sm:py-20 md:py-24 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Card Container */}
        <div
          ref={cardRef}
          className="relative bg-white dark:bg-slate-900/90 rounded-3xl p-6 sm:p-10 md:p-12 border border-slate-100 dark:border-slate-800 shadow-sm transition-all"
        >
          {/* Subtle ambient background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

          {/* Top Section: Left Content + Right Laptop Code Mockup */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10 md:mb-14">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 flex flex-col items-start">
              
              {/* Badge with horizontal gradient line */}
              <div className="flex items-center gap-3 mb-4 sm:mb-5">
                <span className="px-3.5 py-1 rounded-full text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-950/70 border border-blue-200/80 dark:border-blue-900/80">
                  Work Experience
                </span>
                <div className="w-10 sm:w-14 h-[2px] bg-gradient-to-r from-blue-600 to-transparent rounded-full" />
              </div>

              {/* Headline */}
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 dark:text-white tracking-tight leading-[1.18] mb-4">
                My <span className="text-blue-600">Professional</span><br />
                journey so far.
              </h2>

              {/* Subtitle / Description */}
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6 sm:mb-8 max-w-lg">
                A concise overview of my 2+ years of hands-on experience in building scalable websites, business portals, and full-stack software applications.
              </p>

              {/* Stat Block */}
              <div className="flex items-center gap-4 pt-1">
                <span className="text-5xl sm:text-6xl font-black text-blue-600 tracking-tight leading-none select-none">
                  2+
                </span>
                <div className="flex flex-col justify-center">
                  <span className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-tight">
                    Years in Software Development
                  </span>
                  <span className="text-sm sm:text-base font-bold text-blue-600 dark:text-blue-400 leading-tight mt-0.5">
                    Full Stack Development
                  </span>
                </div>
              </div>

            </div>

            {/* Right Column: Sleek Laptop / IDE Code Mockup (Pure CSS & HTML, No img) */}
            <div className="lg:col-span-6 w-full">
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl bg-slate-950 text-slate-200 p-4 sm:p-5 shadow-2xl border border-slate-800/80 font-mono text-xs leading-relaxed"
              >
                {/* IDE Window Title Bar */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                    <span className="ml-2 text-[11px] text-slate-400 font-sans flex items-center gap-1.5">
                      <Terminal size={12} className="text-blue-400" />
                      Experience.tsx
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-sans hidden sm:inline-block">
                    FullStackEngineer.ts
                  </span>
                </div>

                {/* Code Body */}
                <div className="space-y-1 font-mono text-[11px] sm:text-xs overflow-x-auto py-1">
                  <div>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-blue-300">experience</span>:{' '}
                    <span className="text-yellow-300">SoftwareJourney</span> = {'{'}
                  </div>
                  
                  <div className="pl-4">
                    <span className="text-slate-400">role:</span>{' '}
                    <span className="text-emerald-400">"Full Stack Engineer"</span>,
                  </div>
                  
                  <div className="pl-4">
                    <span className="text-slate-400">experience:</span>{' '}
                    <span className="text-cyan-400">"2+ Years Hands-on"</span>,
                  </div>
                  
                  <div className="pl-4">
                    <span className="text-slate-400">stack:</span> [
                    <span className="text-amber-300">"React"</span>,{' '}
                    <span className="text-amber-300">"Next.js"</span>,{' '}
                    <span className="text-amber-300">"Node.js"</span>,{' '}
                    <span className="text-amber-300">"MySQL"</span>],
                  </div>
                  
                  <div className="pl-4">
                    <span className="text-slate-400">architecture:</span> [
                    <span className="text-blue-300">"REST APIs"</span>,{' '}
                    <span className="text-blue-300">"Clean Architecture"</span>],
                  </div>

                  <div className="pl-4">
                    <span className="text-slate-400">solutions:</span> {'{'}
                  </div>
                  <div className="pl-8">
                    <span className="text-slate-400">portals:</span>{' '}
                    <span className="text-emerald-300">"CRM & Business Systems"</span>,
                  </div>
                  <div className="pl-8">
                    <span className="text-slate-400">performance:</span>{' '}
                    <span className="text-emerald-300">"Optimized & Scalable"</span>
                  </div>
                  <div className="pl-4">{'}'},</div>

                  <div className="pl-4">
                    <span className="text-slate-400">status:</span>{' '}
                    <span className="text-cyan-300">"Production-Ready"</span>
                  </div>

                  <div>{'}'};</div>
                </div>

                {/* Bottom Status bar */}
                <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-800/80 text-[10px] text-slate-400 font-sans">
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Compiled Successfully</span>
                  </div>
                  <span className="text-slate-400">UTF-8 • TypeScript</span>
                </div>
              </motion.div>
            </div>

          </div>

          {/* Horizontal Professional Experience Sections */}
          <div className="relative z-10 flex flex-col gap-5 sm:gap-6 mb-10">
            {experiences.map((exp, idx) => (
              <div
                key={exp.id}
                className="rounded-2xl bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 p-5 sm:p-6 hover:border-blue-500/40 hover:shadow-md transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
                  {/* Left Column: Role, Company, Period, Location & Tech Stack */}
                  <div className="lg:col-span-4 flex flex-col justify-between lg:border-r lg:border-slate-200/80 dark:lg:border-slate-700/80 lg:pr-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-tight">
                          {exp.role}
                        </h3>
                        {idx === 0 && (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold">
                            Present
                          </span>
                        )}
                      </div>

                      <p className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-blue-600 dark:text-blue-400">
                        <Building2 size={14} className="shrink-0" />
                        <span>{exp.company}</span>
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 font-semibold">
                          <Calendar size={12} className="text-blue-600 dark:text-blue-400 shrink-0" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px]">
                          <MapPin size={11} className="shrink-0" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="mt-4 pt-3.5 border-t border-slate-200/80 dark:border-slate-700/70 flex flex-wrap gap-1.5 items-center">
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mr-1">
                        Technologies:
                      </span>
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Highlights */}
                  <div className="lg:col-span-8">
                    <ul className="space-y-2">
                      {exp.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2 size={14} className="text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Highlights Row (4 items with dividers) */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 pt-6 sm:pt-8 border-t border-slate-100 dark:border-slate-800">
            
            {/* 1. Full-stack Development */}
            <div className="flex items-center gap-3.5 pr-2 lg:pr-4 lg:border-r border-slate-200 dark:border-slate-800 group">
              <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/60 dark:border-blue-900 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <Code2 size={22} className="stroke-[2.2]" />
              </div>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight">
                Full-stack Development
              </span>
            </div>

            {/* 2. Modern Frontend UI */}
            <div className="flex items-center gap-3.5 px-0 lg:px-6 pr-2 lg:pr-4 lg:border-r border-slate-200 dark:border-slate-800 group">
              <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/60 dark:border-blue-900 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <Monitor size={22} className="stroke-[2.2]" />
              </div>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight">
                Modern Frontend UI
              </span>
            </div>

            {/* 3. Scalable Backend APIs */}
            <div className="flex items-center gap-3.5 px-0 lg:px-6 pr-2 lg:pr-4 lg:border-r border-slate-200 dark:border-slate-800 group">
              <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/60 dark:border-blue-900 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <Database size={22} className="stroke-[2.2]" />
              </div>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight">
                Scalable Backend APIs
              </span>
            </div>

            {/* 4. Performance Focus */}
            <div className="flex items-center gap-3.5 px-0 lg:pl-6 group">
              <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/60 dark:border-blue-900 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <Gauge size={22} className="stroke-[2.2]" />
              </div>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight">
                Performance Focus
              </span>
            </div>

          </div>

          {/* Soft wave motif at bottom matching reference aesthetic */}
          <div className="absolute bottom-0 left-0 right-0 h-3 bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-blue-500/10 rounded-b-3xl pointer-events-none" />

        </div>

      </div>
    </section>
  );
}
