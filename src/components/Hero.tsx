"use client";

import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { ArrowRight, Sparkles, Play } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <div ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Dynamic Background Elements */}
      <motion.div style={{ y: y1, opacity }} className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-accent/[0.08] rounded-full blur-[140px] animate-blob"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-purple-500/[0.05] rounded-full blur-[140px] animate-blob animation-delay-2000"></div>
        <div className="absolute top-[10%] right-[10%] w-[40%] h-[40%] bg-blue-400/[0.05] rounded-full blur-[120px] animate-blob animation-delay-4000"></div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <motion.div variants={itemVariants} className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass bg-white/50 dark:bg-black/30 text-xs font-semibold uppercase tracking-[0.2em] mb-10 border border-black/5 dark:border-white/10 shadow-sm">
          <Sparkles className="w-3 h-3 text-accent" />
          <span>Spring/Summer 2026</span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-[10rem] font-bold tracking-tight text-foreground mb-8 leading-[0.9] -ml-1"
        >
          Curated <br />
          <span className="text-zinc-400 dark:text-zinc-600">
            Excellence.
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-12 font-normal leading-relaxed"
        >
          A convergence of high-fashion and minimalist tech. <br className="hidden md:block" />
          Elevating every interaction into a sophisticated experience.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
        >
          <Link
            href="/#new-arrivals"
            className="px-10 py-5 rounded-full bg-foreground text-background font-semibold text-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 group"
          >
            <span>Shop Collection</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/category/men"
            className="px-10 py-5 rounded-full bg-transparent border border-zinc-200 dark:border-zinc-800 text-foreground font-semibold text-sm hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all duration-300 flex items-center justify-center gap-3"
          >
            <Play className="w-3 h-3 fill-current" />
            View Film
          </Link>
        </motion.div>
      </motion.div>

      {/* Floating Elements / Accents */}
      <div className="absolute bottom-20 left-10 md:left-20 hidden lg:block opacity-30">
        <div className="text-[10px] font-black tracking-[0.5em] uppercase vertical-text transform -rotate-180 -scale-x-100">
          Est. MMXXIV
        </div>
      </div>

      <div className="absolute top-40 right-10 md:right-20 hidden lg:block opacity-30">
        <div className="text-[10px] font-black tracking-[0.5em] uppercase vertical-text">
          Luxe Heritage
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-zinc-200 dark:from-zinc-800 to-transparent"></div>
        <span className="text-[9px] uppercase tracking-[0.4em] text-zinc-400 font-black">Explore</span>
      </motion.div>
    </div>
  );
}

