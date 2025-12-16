"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

interface IntroProps {
  redirectTo?: string;
  duration?: number;
  onFinish?: () => void;
}

export default function Intro({
  redirectTo,
  duration = 3000,
  onFinish,
}: IntroProps) {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(finishIntro, duration);
    return () => clearTimeout(timer);
  }, [duration]);

  const finishIntro = () => {
    onFinish?.();
    if (redirectTo) router.push(redirectTo);
  };

  return (
    <AnimatePresence>
      <motion.div
        onClick={finishIntro}
        className="fixed inset-0 z-[9999] flex items-center justify-center
                   bg-gradient-to-br from-white via-[#f4f8fb] to-[#e8f0f6]
                   cursor-pointer overflow-hidden"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* 🌊 WAVE */}
        <motion.svg
          viewBox="0 0 1440 320"
          className="absolute bottom-0 w-[200%] opacity-40"
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        >
          <path
            fill="#7ba9d0"
            fillOpacity="0.4"
            d="M0,160L60,165.3C120,171,240,181,360,170.7C480,160,600,128,720,122.7C840,117,960,139,1080,154.7C1200,171,1320,181,1380,186.7L1440,192L1440,320L0,320Z"
          />
        </motion.svg>

        {/* CONTENT */}
        <div className="relative flex flex-col items-center text-center px-6 w-full max-w-md">
          {/* GLOW */}
          <div className="absolute -top-24 w-72 h-72 bg-[#7ba9d0]/30 blur-3xl rounded-full" />

          {/* LOGO */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0, filter: "blur(8px)" }}
            animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1 }}
          >
            <Image
              src="/images/logo5.png"
              alt="ElectaHome"
              width={220}
              height={80}
              priority
              className="w-36 md:w-44 mx-auto drop-shadow-lg"
            />
          </motion.div>

          {/* TITLE */}
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 text-3xl md:text-4xl font-extrabold tracking-wide"
          >
            <span className="text-[#7ba9d0]">Electa</span>
            <span className="text-gray-700">Home</span>
          </motion.h1>

          {/* TAGLINE */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-500 mt-3 text-sm md:text-base"
          >
            Elektronik Modern & Terpercaya
          </motion.p>

          {/* LOADING */}
          <div className="w-full h-1.5 bg-gray-200/70 rounded-full mt-10 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#7ba9d0] to-[#4a6fa5]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{
                duration: (duration - 600) / 1000,
                ease: "easeInOut",
              }}
            />
          </div>

          <p className="text-xs text-gray-400 mt-4">
            Tap di mana saja untuk lanjut
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
