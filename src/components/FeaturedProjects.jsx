import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectCategories, projectsList } from '../data/portfolioData';
import RevealOnScroll from './common/RevealOnScroll';

/**
 * LazyVideo: Defers mounting and playing video until within viewport.
 * Automatically pauses when scrolled away to save CPU and RAM.
 */
function LazyVideo({ src, poster, className = '' }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          if (videoRef.current) {
            videoRef.current.play().catch(() => {});
          }
        } else {
          if (videoRef.current) {
            videoRef.current.pause();
          }
        }
      },
      { rootMargin: '250px 0px 250px 0px', threshold: 0.1 }
    );

    const el = containerRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative bg-slate-950 overflow-hidden ${className}`}>
      {shouldLoad ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onPlaying={() => setIsPlaying(true)}
          className={`w-full h-full object-cover transition-opacity duration-700 ${
            isPlaying ? 'opacity-100' : 'opacity-80'
          }`}
        />
      ) : (
        <div className="w-full h-full bg-slate-900 animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-blue-500/40 border-t-blue-500 animate-spin"></div>
        </div>
      )}
    </div>
  );
}

/**
 * LazyImage: Smooth skeleton placeholder with fade-in on load
 */
function LazyImage({ src, alt, className = '' }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden bg-zinc-950">
      {!loaded && (
        <div className="absolute inset-0 bg-slate-800 animate-pulse"></div>
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`${className} transition-opacity duration-500 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

export default function FeaturedProjects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredProjects = activeCategory === 'All'
    ? projectsList
    : projectsList.filter(p => p.category === activeCategory);

  const count = filteredProjects.length;

  // Keep index within bounds if category changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  const handlePrev = useCallback(() => {
    if (count <= 1) return;
    setCurrentIndex(prev => (prev - 1 + count) % count);
  }, [count]);

  const handleNext = useCallback(() => {
    if (count <= 1) return;
    setCurrentIndex(prev => (prev + 1) % count);
  }, [count]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentIndex(0);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext]);

  return (
    <section id="projects" className="py-16 sm:py-24 md:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Row with Pill, Title, Subtitle */}
        <RevealOnScroll direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4">
            <div>
              <div className="theme-pill mb-3">
                <span className="font-bold tracking-wider uppercase text-[11px]">Featured Projects</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-heading)] tracking-tight mb-2">
                Some of my <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 bg-clip-text text-transparent">website projects</span>
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-body)]">
                A showcase of websites and web applications I have built for clients, businesses, and during my experience.
              </p>
            </div>

            <button
              onClick={() => handleCategoryChange('All')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              <span>View All ({projectsList.length} Projects)</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </RevealOnScroll>

        {/* Filter Categories Row */}
        <RevealOnScroll direction="up" delay={80}>
          <div className="flex items-center gap-2 mb-8 sm:mb-12 overflow-x-auto pb-2 scrollbar-none">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#0c1222] text-white shadow-xs'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </RevealOnScroll>

        {/* 3D Coverflow Stage */}
        <div 
          className="relative w-full min-h-[280px] sm:min-h-[350px] md:min-h-[410px] flex items-center justify-center py-2"
          style={{ perspective: '1400px' }}
        >
          {filteredProjects.map((project, idx) => {
            // Compute circular difference
            let diff = idx - currentIndex;
            if (count > 2) {
              if (diff > count / 2) diff -= count;
              if (diff < -count / 2) diff += count;
            }

            const isCenter = diff === 0;
            const isLeft = diff === -1;
            const isRight = diff === 1;
            const isVisible = isCenter || isLeft || isRight;

            // Positioning variables
            let xOffset = '0%';
            let rotateY = 0;
            let scale = 1;
            let zIndex = 10;
            let opacity = 0;

            if (isCenter) {
              xOffset = '0%';
              rotateY = 0;
              scale = 1;
              zIndex = 30;
              opacity = 1;
            } else if (isLeft) {
              xOffset = '-52%';
              rotateY = 24;
              scale = 0.50;
              zIndex = 15;
              opacity = 0.82;
            } else if (isRight) {
              xOffset = '52%';
              rotateY = -24;
              scale = 0.50;
              zIndex = 15;
              opacity = 0.82;
            } else {
              xOffset = diff < 0 ? '-85%' : '85%';
              rotateY = diff < 0 ? 30 : -30;
              scale = 0.40;
              zIndex = 5;
              opacity = 0;
            }

            return (
              <motion.div
                key={project.id}
                className="absolute w-[88vw] max-w-[460px] sm:max-w-[580px] md:max-w-[700px] lg:max-w-[760px] cursor-pointer"
                animate={{
                  x: xOffset,
                  rotateY: rotateY,
                  scale: scale,
                  zIndex: zIndex,
                  opacity: opacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 28,
                }}
                style={{
                  transformStyle: 'preserve-3d',
                  pointerEvents: isVisible ? 'auto' : 'none',
                }}
                onClick={() => {
                  if (isLeft) handlePrev();
                  if (isRight) handleNext();
                }}
                drag={isCenter ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x > 80 || info.velocity.x > 350) {
                    handlePrev();
                  } else if (info.offset.x < -80 || info.velocity.x < -350) {
                    handleNext();
                  }
                }}
              >
                {/* Center / Active Card (MacBook Bezel Mockup) */}
                {isCenter ? (
                  <div className="relative bg-[#18191c] dark:bg-[#121316] rounded-xl sm:rounded-2xl p-1.5 sm:p-2.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] border border-zinc-700/60 ring-1 ring-white/10 select-none">
                    {/* Top Mac Bezel Bar */}
                    <div className="flex items-center justify-between pb-1.5 sm:pb-2 px-1 border-b border-zinc-800/70">
                      {/* Traffic Lights */}
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#ef4444] border border-[#dc2626]/40" />
                        <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#f59e0b] border border-[#d97706]/40" />
                        <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#10b981] border border-[#059669]/40" />
                      </div>

                      {/* Project Title Bar Monospace */}
                      <div className="text-[10px] sm:text-[11px] text-zinc-400 font-mono tracking-wide truncate max-w-[65%] sm:max-w-[75%] text-center">
                        {project.title} — {project.subtitle || project.category}
                      </div>

                      {/* Subtle Window Dot / Spacer */}
                      <div className="w-6 sm:w-8 flex justify-end">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-600/40" />
                      </div>
                    </div>

                    {/* Display Screen */}
                    <div className="relative aspect-[16/8.8] sm:aspect-[16/8] w-full rounded-lg sm:rounded-xl overflow-hidden bg-black mt-1 sm:mt-1.5 border border-zinc-800/80 group">
                      {project.video ? (
                        <LazyVideo
                          src={project.video}
                          poster={project.image}
                          className="w-full h-full"
                        />
                      ) : (
                        <LazyImage
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-contain"
                        />
                      )}

                      {/* Subtle Vignette Gradient for Depth */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                      {/* Floating Bottom Glass Banner / Pill Inside Screen */}
                      <div className="absolute bottom-2 sm:bottom-2.5 left-2 right-2 sm:left-3 sm:right-3 z-20 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md rounded-xl sm:rounded-2xl p-2 sm:p-2.5 border border-white/60 dark:border-zinc-700/70 shadow-2xl flex items-center justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white leading-tight truncate">
                            {project.title}
                          </h3>
                          <p className="text-[10px] sm:text-xs text-zinc-500 dark:text-zinc-400 font-mono tracking-normal mt-0.5 truncate">
                            {project.subtitle || project.description}
                          </p>
                        </div>

                        {/* Action Link Button */}
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-zinc-950 hover:bg-black text-white dark:bg-white dark:hover:bg-zinc-100 dark:text-zinc-950 text-xs font-semibold shadow-xs transition-all hover:scale-105"
                            >
                              <span>Live Demo</span>
                              <ExternalLink size={13} />
                            </a>
                          )}
                          {!project.liveUrl && !project.githubUrl && project.badge && (
                            <span
                              className={`inline-flex items-center px-3 py-1.5 rounded-full text-[11px] font-bold ${
                                project.badgeColor || 'bg-zinc-100 text-zinc-800 border border-zinc-200'
                              }`}
                            >
                              {project.badge}
                            </span>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold shadow-xs transition-all hover:scale-105"
                            >
                              <GithubIcon size={13} />
                              <span>GitHub</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* MacBook Notch / Bottom Opening Indent */}
                    <div className="w-16 sm:w-20 h-0.5 sm:h-1 rounded-full bg-zinc-800/80 mx-auto mt-1 sm:mt-1.5" />
                  </div>
                ) : (
                  /* Side Angled Card (Pure Rounded Image Card - Matching Reference) */
                  <div className="relative aspect-[16/8.8] sm:aspect-[16/8] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-zinc-200/50 dark:border-zinc-700/50 group select-none transition-all duration-300">
                    {/* Screen Thumbnail - Fully Grayscale */}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-contain bg-zinc-950 filter grayscale contrast-90 brightness-95 group-hover:brightness-100 transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />

                    {/* Small Floating Name Tag Badge at Bottom Left */}
                    <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 z-10 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-semibold text-zinc-900 dark:text-white shadow-lg border border-white/50 dark:border-zinc-700/60">
                      {project.title}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Carousel Bottom Controls: Previous Arrow, Pagination Dots, Next Arrow */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 mt-8 sm:mt-10">
          {/* Previous Arrow Button */}
          <button
            onClick={handlePrev}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            aria-label="Previous project"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Pagination Indicators (Active pill + dots) */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {filteredProjects.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => setCurrentIndex(dotIdx)}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  currentIndex === dotIdx
                    ? 'w-7 sm:w-8 h-2 bg-slate-900 dark:bg-white'
                    : 'w-2 h-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                }`}
                aria-label={`Go to slide ${dotIdx + 1}`}
              />
            ))}
          </div>

          {/* Next Arrow Button */}
          <button
            onClick={handleNext}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            aria-label="Next project"
          >
            <ChevronRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}
