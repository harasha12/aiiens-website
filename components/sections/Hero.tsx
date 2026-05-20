"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-[-200px] right-[-150px] w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full" />

      <div className="absolute bottom-[-200px] left-[-150px] w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full" />

      {/* Grid Background */}
      <div
        className="
          absolute
          inset-0
          opacity-10
          [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)]
          [background-size:60px_60px]
        "
      />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >

          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-6">
            AI Infrastructure For Everyday Life
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">

            Building India’s

            <span
              className="
                block
                bg-gradient-to-r
                from-cyan-400
                via-blue-500
                to-purple-500
                bg-clip-text
                text-transparent
              "
            >
              AI Ecosystem
            </span>

            for Healthcare &
            Intelligent Computing

          </h1>

          <p className="mt-8 text-gray-400 text-lg max-w-xl leading-relaxed">
            AIIENS is building next-generation AI systems
            for healthcare, automation, enterprise workflows
            and intelligent digital infrastructure.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-10">

           <a
  href="#ecosystem"
  className="
    px-7
    py-3
    rounded-full
    bg-gradient-to-r
    from-cyan-400
    to-blue-500
    text-black
    font-semibold
    hover:scale-105
    transition
    shadow-[0_0_40px_rgba(6,182,212,0.35)]
  "
>
  Explore Ecosystem
</a>

            <button
              className="
                px-7
                py-3
                rounded-full
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                hover:bg-white/10
                transition
              "
            >
              Request Demo
            </button>

          </div>

        </motion.div>

{/* RIGHT SIDE LOGO */}
<motion.div
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{
    opacity: 1,
    scale: 1,
  }}
  transition={{
    duration: 1,
  }}
  className="relative flex items-center justify-center"
>

  <div className="relative w-full max-w-[650px]">

    <Image
      src="/logo.png"
      alt="AIIENS Logo"
      width={900}
      height={900}
      priority
      className="
        w-full
        h-auto
        object-contain
        drop-shadow-[0_0_80px_rgba(34,211,238,0.35)]
      "
    />

  </div>

  {/* AI HEALTH */}
  <motion.div
    className="
      absolute
      top-10
      left-0
      glass
      px-5
      py-3
      rounded-2xl
      border
      border-white/10
    "
  >
    AI HEALTH
  </motion.div>

  {/* AI OS */}
  <motion.div
    className="
      absolute
      bottom-10
      right-0
      glass
      px-5
      py-3
      rounded-2xl
      border
      border-white/10
    "
  >
    AI OS
  </motion.div>

</motion.div>

      </div>

    </section>
  );
}