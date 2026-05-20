"use client";

import { motion } from "framer-motion";

const roadmap = [
  {
    year: "2025",
    title: "AI HEALTH",
    desc: "Launching intelligent healthcare diagnostics and AI-assisted medical systems.",
  },
  {
    year: "2026",
    title: "AI OS",
    desc: "Building an AI-native operating ecosystem for automation and enterprise workflows.",
  },
  {
    year: "2027",
    title: "AI CLOUD",
    desc: "Deploying scalable AI infrastructure and distributed cloud intelligence.",
  },
  {
    year: "2028",
    title: "AGI INFRASTRUCTURE",
    desc: "Researching advanced artificial general intelligence systems and cognitive computing.",
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative py-32 px-6 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute right-[-200px] top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-[140px] rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >

          <p className="text-cyan-400 tracking-[0.3em] uppercase text-sm mb-4">
            Future Roadmap
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            The Future Of AIIENS
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            A roadmap towards next-generation artificial intelligence,
            intelligent infrastructure and AGI-powered ecosystems.
          </p>

        </motion.div>

        {/* TIMELINE */}
        <div className="relative">

          {/* CENTER LINE */}
          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[2px] h-full bg-white/10" />

          <div className="flex flex-col gap-24">

            {roadmap.map((item, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -80 : 80,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.8,
                }}
                viewport={{ once: true }}
                className={`
                  relative
                  flex
                  ${index % 2 === 0 ? "justify-start" : "justify-end"}
                `}
              >

                {/* CARD */}
                <div
                  className="
                    w-full
                    md:w-[45%]
                    p-8
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/5
                    backdrop-blur-2xl
                    relative
                    overflow-hidden
                    group
                  "
                >

                  {/* Hover Glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-cyan-500/10 blur-3xl" />

                  <div className="relative z-10">

                    <p className="text-cyan-400 text-sm tracking-[0.3em] mb-4">
                      {item.year}
                    </p>

                    <h3 className="text-3xl font-bold mb-4">
                      {item.title}
                    </h3>

                    <p className="text-gray-400 text-lg leading-relaxed">
                      {item.desc}
                    </p>

                  </div>

                </div>

                {/* DOT */}
                <div
                  className="
                    absolute
                    left-1/2
                    top-1/2
                    -translate-x-1/2
                    -translate-y-1/2
                    w-6
                    h-6
                    rounded-full
                    bg-cyan-400
                    shadow-[0_0_30px_rgba(6,182,212,0.8)]
                    z-20
                  "
                />

              </motion.div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}