"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Clock, Sparkles } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function FlashSaleBanner() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Set end date to 3 days from now
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 3);

    const calculateTimeLeft = () => {
      const difference = endDate.getTime() - new Date().getTime();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className="relative overflow-hidden"
      >
        <div className="bg-gradient-to-r from-rose-600 via-purple-600 to-indigo-600 py-3 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-4 md:gap-8 text-white">
            {/* Icon */}
            <Sparkles className="w-5 h-5 animate-pulse hidden sm:block" />
            
            {/* Text */}
            <span className="text-sm font-bold uppercase tracking-wider">
              Flash Sale: Up to 50% Off
            </span>

            {/* Countdown */}
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <div className="flex gap-1 text-sm font-mono font-bold">
                <TimeBlock value={timeLeft.days} label="d" />
                <span>:</span>
                <TimeBlock value={timeLeft.hours} label="h" />
                <span>:</span>
                <TimeBlock value={timeLeft.minutes} label="m" />
                <span className="hidden sm:inline">:</span>
                <TimeBlock value={timeLeft.seconds} label="s" className="hidden sm:flex" />
              </div>
            </div>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-1.5 bg-white text-purple-600 rounded-full text-xs font-bold hover:bg-zinc-100 transition-colors hidden md:block"
            >
              Shop Now
            </motion.button>

            {/* Close */}
            <button
              onClick={() => setIsVisible(false)}
              className="absolute right-4 text-white/70 hover:text-white transition-colors"
            >
              ×
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function TimeBlock({ value, label, className = "" }: { value: number; label: string; className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <span className="bg-white/20 px-1.5 py-0.5 rounded">
        {value.toString().padStart(2, "0")}
      </span>
      <span className="text-xs ml-0.5 opacity-70">{label}</span>
    </div>
  );
}
