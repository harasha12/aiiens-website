"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute left-[-200px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-5">
            About AIIENS
          </p>

          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            Building Intelligent
            <span className="block bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              AI Infrastructure
            </span>
            For The Future
          </h2>

          <p className="mt-8 text-gray-400 text-lg leading-relaxed">
            AIIENS is focused on creating next-generation AI systems
            for healthcare, enterprise automation, intelligent cloud
            infrastructure and scalable computing ecosystems.
          </p>

          <p className="mt-6 text-gray-400 text-lg leading-relaxed">
            Our mission is to build futuristic AI platforms that
            enhance productivity, improve healthcare systems and
            empower businesses with intelligent digital solutions.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-5 mt-10">

            <button
              className="
                px-7
                py-3
                rounded-full
                bg-gradient-to-r
                from-cyan-400
                to-blue-500
                text-black
                font-semibold
                shadow-[0_0_35px_rgba(6,182,212,0.35)]
                hover:scale-105
                transition
              "
            >
              Learn More
            </button>

            <a
  href="#footer"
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
  Contact Team
</a>

          </div>

        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative flex items-center justify-center"
        >

          {/* OUTER RING */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 30,
              ease: "linear",
            }}
            className="
              absolute
              w-[420px]
              h-[420px]
              rounded-full
              border
              border-cyan-400/10
            "
          />

          {/* INNER RING */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: "linear",
            }}
            className="
              absolute
              w-[320px]
              h-[320px]
              rounded-full
              border
              border-blue-500/10
            "
          />

          {/* MAIN CORE */}
          <div
            className="
              relative
              w-[260px]
              h-[260px]
              rounded-full
              bg-gradient-to-br
              from-cyan-400/20
              to-blue-500/20
              border
              border-white/10
              backdrop-blur-3xl
              flex
              items-center
              justify-center
              shadow-[0_0_100px_rgba(6,182,212,0.25)]
            "
          >

            <div
              className="
                text-4xl
                font-black
                tracking-[0.3em]
                bg-gradient-to-r
                from-cyan-300
                to-blue-500
                bg-clip-text
                text-transparent
              "
            >
              AIIENS
            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}