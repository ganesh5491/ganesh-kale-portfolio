import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';

// User's existing high-resolution assets
import img1 from '../assets/1.png';
import img2 from '../assets/2.png';
import img3 from '../assets/3.png';
// Continuous overview asset for Stage 1-3
import bannerFullImg from '../assets/services-main-banner.jpg';

// User's exact existing service content
const servicesList = [
  {
    id: "business-websites",
    number: "01",
    tag: "DIGITAL PRESENCE",
    title: "High-Converting Business Websites",
    description: "Bespoke corporate websites and digital storefronts engineered for market authority. Built with Next.js and React for blazing sub-second load times, mobile perfection, and search engine dominance.",
    highlights: ["SEO", "Performance", "Responsive"],
    image: img1,
  },
  {
    id: "web-applications",
    number: "02",
    tag: "CUSTOM DEVELOPMENT",
    title: "Custom Web Applications",
    description: "From interactive SaaS platforms to client dashboards and portal systems. Engineered with state-of-the-art frontend frameworks, secure backend REST APIs, authentication protocols, and real-time database flow.",
    highlights: ["Full Stack", "APIs", "Security"],
    image: img2,
  },
  {
    id: "crm-erp-solutions",
    number: "03",
    tag: "ENTERPRISE SOLUTIONS",
    title: "CRM & ERP Business Solutions",
    description: "Tailor-made management portals that streamline operations, eliminate repetitive manual tasks, track leads across stages, and deliver live executive analytics with role-based team permissions.",
    highlights: ["Automation", "Workflows", "Analytics"],
    image: img3,
  }
];

export default function Services({ onSelectService }) {
  const sectionRef = useRef(null);
  const contentContainerRef = useRef(null);
  const headerRef = useRef(null);
  const arenaRef = useRef(null);
  const panelsWrapperRef = useRef(null);

  // Single continuous overlay image for Stage 1 & 2 (guarantees zero seams / zero notches)
  const fullBannerOverlayRef = useRef(null);

  // Panels for GPU translation
  const panel1Ref = useRef(null);
  const panel2Ref = useRef(null);
  const panel3Ref = useRef(null);

  // Flip image boxes
  const box1Ref = useRef(null);
  const box2Ref = useRef(null);
  const box3Ref = useRef(null);

  // 3D Flips
  const flip1Ref = useRef(null);
  const flip2Ref = useRef(null);
  const flip3Ref = useRef(null);

  // Front faces for border radius
  const front1Ref = useRef(null);
  const front2Ref = useRef(null);
  const front3Ref = useRef(null);

  // Card Content beneath images (Revealed in Stage 5)
  const content1Ref = useRef(null);
  const content2Ref = useRef(null);
  const content3Ref = useRef(null);

  // Arrow badges in top-right of cards
  const badge1Ref = useRef(null);
  const badge2Ref = useRef(null);
  const badge3Ref = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    // Desktop: 100% GPU-accelerated buttery smooth 5-stage scroll animation
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      // Calculate responsive starting height for full 16:9 aspect ratio display
      const arenaWidth = arenaRef.current ? arenaRef.current.offsetWidth : 1000;
      const fullBannerHeight = Math.round(arenaWidth * (9 / 16));
      const cardImageHeight = Math.min(280, Math.round(fullBannerHeight * 0.55));

      // Hardware-accelerated initial states
      gsap.set(contentContainerRef.current, { y: 0, force3D: true });
      gsap.set(headerRef.current, { autoAlpha: 0, y: -20, force3D: true });
      gsap.set(arenaRef.current, { scale: 1.05, width: '96%', force3D: true });
      gsap.set(fullBannerOverlayRef.current, { height: fullBannerHeight, autoAlpha: 1, borderRadius: '1.5rem' });
      gsap.set(panelsWrapperRef.current, { borderRadius: '1.5rem', overflow: 'hidden' });
      gsap.set([box1Ref.current, box2Ref.current, box3Ref.current], { height: fullBannerHeight, borderRadius: '0px' });
      gsap.set([panel1Ref.current, panel2Ref.current, panel3Ref.current], { x: 0, force3D: true });
      gsap.set([flip1Ref.current, flip2Ref.current, flip3Ref.current], { rotateY: 0, transformPerspective: 1200, force3D: true });
      gsap.set([front1Ref.current, front2Ref.current, front3Ref.current], { borderRadius: '0px' });
      gsap.set([content1Ref.current, content2Ref.current, content3Ref.current], { autoAlpha: 0, y: 25, force3D: true });
      gsap.set([badge1Ref.current, badge2Ref.current, badge3Ref.current], { autoAlpha: 0, scale: 0.7, force3D: true });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=2200',
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          fastScrollEnd: true,
        },
      });

      // Total timeline = 100 units

      // STAGE 1 (0 to 15%):
      // 100% undivided, seamless, full continuous image with zero cuts/seams
      tl.addLabel('stage1', 0);

      // STAGE 2 (15 to 35%):
      // Smooth zoom-out, header reveal, slowly reduce height, and shift section slightly upside
      tl.addLabel('stage2', 15);
      tl.to(
        contentContainerRef.current,
        {
          y: -48,
          duration: 20,
          ease: 'power1.out',
        },
        15
      );
      tl.to(
        headerRef.current,
        {
          autoAlpha: 1,
          y: 0,
          duration: 20,
          ease: 'power1.out',
        },
        15
      );
      tl.to(
        arenaRef.current,
        {
          scale: 0.88,
          duration: 20,
          ease: 'power1.out',
        },
        15
      );
      tl.to(
        [fullBannerOverlayRef.current, box1Ref.current, box2Ref.current, box3Ref.current],
        {
          height: cardImageHeight,
          duration: 20,
          ease: 'power1.inOut',
        },
        15
      );

      // STAGE 3 (35 to 60%):
      // Full banner overlay fades as the 3 panels slide apart in 3D with rounded corners
      tl.addLabel('stage3', 35);
      tl.to(
        fullBannerOverlayRef.current,
        {
          autoAlpha: 0,
          duration: 8,
          ease: 'power1.out',
        },
        35
      );
      tl.to(
        panelsWrapperRef.current,
        {
          overflow: 'visible',
          duration: 1,
        },
        35
      );
      tl.to(
        panel1Ref.current,
        {
          x: -26,
          duration: 25,
          ease: 'power1.inOut',
        },
        35
      );
      tl.to(
        panel3Ref.current,
        {
          x: 26,
          duration: 25,
          ease: 'power1.inOut',
        },
        35
      );
      tl.to(
        [box1Ref.current, box2Ref.current, box3Ref.current, front1Ref.current, front2Ref.current, front3Ref.current],
        {
          borderRadius: '1rem',
          duration: 25,
          ease: 'power1.inOut',
        },
        35
      );

      // STAGE 4 (60 to 80%):
      // 3D Flip rotation revealing user's original service images (img1, img2, img3)
      tl.addLabel('stage4', 60);
      tl.to(
        [flip1Ref.current, flip2Ref.current, flip3Ref.current],
        {
          rotateY: 180,
          stagger: 2,
          duration: 20,
          ease: 'power1.inOut',
        },
        60
      );
      tl.to(
        [badge1Ref.current, badge2Ref.current, badge3Ref.current],
        {
          autoAlpha: 1,
          scale: 1,
          stagger: 2,
          duration: 15,
          ease: 'back.out(1.5)',
        },
        65
      );

      // STAGE 5 (80 to 100%):
      // Final 3-Card layout revealing text content & Explore links
      tl.addLabel('stage5', 80);
      tl.to(
        [content1Ref.current, content2Ref.current, content3Ref.current],
        {
          autoAlpha: 1,
          y: 0,
          stagger: 2,
          duration: 20,
          ease: 'power1.out',
        },
        80
      );
    });

    // Mobile / reduced motion fallback: display cards directly with clean aspect ratio
    mm.add("(max-width: 767px), (prefers-reduced-motion: reduce)", () => {
      gsap.set(headerRef.current, { autoAlpha: 1, y: 0 });
      gsap.set(fullBannerOverlayRef.current, { autoAlpha: 0, display: 'none' });
      gsap.set([content1Ref.current, content2Ref.current, content3Ref.current], { autoAlpha: 1, y: 0 });
      gsap.set([badge1Ref.current, badge2Ref.current, badge3Ref.current], { autoAlpha: 1, scale: 1 });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-white dark:bg-slate-900/95 overflow-hidden min-h-screen flex flex-col justify-center items-center pt-8 sm:pt-12 md:pt-14 pb-12 md:pb-16"
    >
      <div
        ref={contentContainerRef}
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center will-change-transform"
      >
        
        {/* Header Bar with User's Existing Typography */}
        <div
          ref={headerRef}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8 will-change-transform"
        >
          <div>
            <span className="text-[11px] sm:text-xs font-bold tracking-widest text-slate-400 dark:text-slate-500 uppercase block mb-1.5">
              OUR EXPERTISE
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Website Development{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 bg-clip-text text-transparent">
                Services
              </span>
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 mt-1">
              Designed for performance. Engineered for growth.
            </p>
          </div>

          {/* Navigation Arrow Controls */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              aria-label="Previous service"
              className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shadow-xs"
            >
              <ChevronLeft size={19} />
            </button>
            <button
              aria-label="Next service"
              className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shadow-xs"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>

        {/* Master Arena for Desktop */}
        <div
          ref={arenaRef}
          className="relative w-full mx-auto will-change-transform"
        >
          {/* Stage 1 & 2 Undivided Continuous Image: 100% full, zero cuts, zero notches */}
          <div
            ref={fullBannerOverlayRef}
            className="hidden md:block absolute top-0 left-0 w-full overflow-hidden shadow-xs z-20 pointer-events-none will-change-transform"
          >
            <img
              src={bannerFullImg}
              alt="Website Development Overview"
              className="w-full h-full object-cover block"
            />
          </div>

          {/* Continuous flex container: 0 gap initially, seamlessly displaying the 3 panels underneath */}
          <div
            ref={panelsWrapperRef}
            className="hidden md:flex items-start w-full relative z-10"
          >
            
            {/* Panel 1: High-Converting Business Websites (Left 1/3) */}
            <div
              ref={panel1Ref}
              onClick={() => onSelectService && onSelectService(servicesList[0])}
              className="flex-1 cursor-pointer flex flex-col will-change-transform"
            >
              {/* Image Flip Container with full starting height */}
              <div
                ref={box1Ref}
                className="relative w-full will-change-transform overflow-hidden min-h-[260px]"
                style={{ perspective: 1200 }}
              >
                <div
                  ref={flip1Ref}
                  className="relative w-full h-full will-change-transform"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Front Face: Exact Left 1/3 slice of continuous banner */}
                  <div
                    ref={front1Ref}
                    className="absolute inset-0 w-full h-full overflow-hidden bg-slate-100 dark:bg-slate-800 will-change-transform"
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                  >
                    <img
                      src={bannerFullImg}
                      alt="Website Development Overview"
                      className="absolute top-0 left-0 h-full w-[300%] max-w-none object-cover pointer-events-none"
                      style={{ objectPosition: '0% 50%' }}
                    />
                  </div>

                  {/* Back Face: Original Service 1 Image (img1) */}
                  <div
                    className="absolute inset-0 w-full h-full overflow-hidden rounded-2xl shadow-md bg-slate-100 dark:bg-slate-800 will-change-transform"
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <img
                      src={img1}
                      alt={servicesList[0].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      ref={badge1Ref}
                      className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-md flex items-center justify-center text-slate-700 dark:text-slate-200"
                    >
                      <ArrowUpRight size={15} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Text Content (Revealed in Stage 5) */}
              <div ref={content1Ref} className="pt-4 px-1 will-change-transform">
                <span className="text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500 uppercase block mb-1">
                  {servicesList[0].number} / {servicesList[0].tag}
                </span>
                <h3 className="text-lg lg:text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
                  {servicesList[0].title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3 line-clamp-3">
                  {servicesList[0].description}
                </p>
                <div className="flex items-center justify-between flex-wrap gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    {servicesList[0].highlights.map((h, hIdx) => (
                      <span key={hIdx}>
                        {h}{hIdx < servicesList[0].highlights.length - 1 && ' • '}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1">
                    Explore <ArrowUpRight size={13} />
                  </span>
                </div>
              </div>
            </div>

            {/* Panel 2: Custom Web Applications (Middle 1/3) */}
            <div
              ref={panel2Ref}
              onClick={() => onSelectService && onSelectService(servicesList[1])}
              className="flex-1 cursor-pointer flex flex-col will-change-transform"
            >
              <div
                ref={box2Ref}
                className="relative w-full will-change-transform overflow-hidden min-h-[260px]"
                style={{ perspective: 1200 }}
              >
                <div
                  ref={flip2Ref}
                  className="relative w-full h-full will-change-transform"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Front Face: Exact Middle 1/3 slice of continuous banner */}
                  <div
                    ref={front2Ref}
                    className="absolute inset-0 w-full h-full overflow-hidden bg-slate-100 dark:bg-slate-800 will-change-transform"
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                  >
                    <img
                      src={bannerFullImg}
                      alt="Website Development Overview"
                      className="absolute top-0 -left-[100%] h-full w-[300%] max-w-none object-cover pointer-events-none"
                      style={{ objectPosition: '50% 50%' }}
                    />
                  </div>

                  {/* Back Face: Original Service 2 Image (img2) */}
                  <div
                    className="absolute inset-0 w-full h-full overflow-hidden rounded-2xl shadow-md bg-slate-100 dark:bg-slate-800 will-change-transform"
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <img
                      src={img2}
                      alt={servicesList[1].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      ref={badge2Ref}
                      className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-md flex items-center justify-center text-slate-700 dark:text-slate-200"
                    >
                      <ArrowUpRight size={15} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Text Content (Revealed in Stage 5) */}
              <div ref={content2Ref} className="pt-4 px-1 will-change-transform">
                <span className="text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500 uppercase block mb-1">
                  {servicesList[1].number} / {servicesList[1].tag}
                </span>
                <h3 className="text-lg lg:text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
                  {servicesList[1].title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3 line-clamp-3">
                  {servicesList[1].description}
                </p>
                <div className="flex items-center justify-between flex-wrap gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    {servicesList[1].highlights.map((h, hIdx) => (
                      <span key={hIdx}>
                        {h}{hIdx < servicesList[1].highlights.length - 1 && ' • '}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1">
                    Explore <ArrowUpRight size={13} />
                  </span>
                </div>
              </div>
            </div>

            {/* Panel 3: CRM & ERP Business Solutions (Right 1/3) */}
            <div
              ref={panel3Ref}
              onClick={() => onSelectService && onSelectService(servicesList[2])}
              className="flex-1 cursor-pointer flex flex-col will-change-transform"
            >
              <div
                ref={box3Ref}
                className="relative w-full will-change-transform overflow-hidden min-h-[260px]"
                style={{ perspective: 1200 }}
              >
                <div
                  ref={flip3Ref}
                  className="relative w-full h-full will-change-transform"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Front Face: Exact Right 1/3 slice of continuous banner */}
                  <div
                    ref={front3Ref}
                    className="absolute inset-0 w-full h-full overflow-hidden bg-slate-100 dark:bg-slate-800 will-change-transform"
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                  >
                    <img
                      src={bannerFullImg}
                      alt="Website Development Overview"
                      className="absolute top-0 -left-[200%] h-full w-[300%] max-w-none object-cover pointer-events-none"
                      style={{ objectPosition: '100% 50%' }}
                    />
                  </div>

                  {/* Back Face: Original Service 3 Image (img3) */}
                  <div
                    className="absolute inset-0 w-full h-full overflow-hidden rounded-2xl shadow-md bg-slate-100 dark:bg-slate-800 will-change-transform"
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <img
                      src={img3}
                      alt={servicesList[2].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      ref={badge3Ref}
                      className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-md flex items-center justify-center text-slate-700 dark:text-slate-200"
                    >
                      <ArrowUpRight size={15} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Text Content (Revealed in Stage 5) */}
              <div ref={content3Ref} className="pt-4 px-1 will-change-transform">
                <span className="text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500 uppercase block mb-1">
                  {servicesList[2].number} / {servicesList[2].tag}
                </span>
                <h3 className="text-lg lg:text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
                  {servicesList[2].title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3 line-clamp-3">
                  {servicesList[2].description}
                </p>
                <div className="flex items-center justify-between flex-wrap gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    {servicesList[2].highlights.map((h, hIdx) => (
                      <span key={hIdx}>
                        {h}{hIdx < servicesList[2].highlights.length - 1 && ' • '}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1">
                    Explore <ArrowUpRight size={13} />
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Mobile Fallback: Direct Responsive 3-Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:hidden gap-6">
            {servicesList.map((service) => (
              <div
                key={service.id}
                onClick={() => onSelectService && onSelectService(service)}
                className="flex flex-col cursor-pointer group"
              >
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-sm bg-slate-100 dark:bg-slate-800">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm flex items-center justify-center text-slate-700 dark:text-slate-200">
                    <ArrowUpRight size={14} />
                  </div>
                </div>
                <div className="pt-3.5">
                  <span className="text-[10px] font-semibold tracking-wider text-slate-400 dark:text-slate-500 uppercase block mb-1">
                    {service.number} / {service.tag}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-2.5 line-clamp-3">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-1 text-[10px] text-slate-400">
                      {service.highlights.join(' • ')}
                    </div>
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1">
                      Explore <ArrowUpRight size={13} />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
