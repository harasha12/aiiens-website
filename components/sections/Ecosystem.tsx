"use client";

import { motion } from "framer-motion";

const ecosystemItems = [
  {
    title: "AI HEALTH",
    desc: "Next-generation healthcare intelligence and diagnostics powered by AI.",
  },
  {
    title: "AI OS",
    desc: "An intelligent operating ecosystem for automation and productivity.",
  },
  {
    title: "AI CLOUD",
    desc: "Scalable AI infrastructure for enterprises and startups.",
  },
  {
    title: "AI SECURITY",
    desc: "Advanced cyber intelligence and AI-driven protection systems.",
  },
];

export default function Ecosystem() {
  return (
    <section id="ecosystem" className="relative py-32 px-6 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-[140px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* SECTION TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="text-cyan-400 tracking-[0.3em] uppercase text-sm mb-4">
            Our Ecosystem
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            Building The Future Of AI
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            AIIENS develops powerful AI platforms for healthcare,
            infrastructure, automation and intelligent computing.
          </p>

        </motion.div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 gap-8">

          {ecosystemItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="
                relative
                group
                p-8
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-2xl
                overflow-hidden
              "
            >

              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-cyan-500/10 blur-3xl" />

              <div className="relative z-10">

                <div
                  className="
                    w-16
                    h-16
                    rounded-2xl
                    bg-gradient-to-br
                    from-cyan-400
                    to-blue-500
                    mb-6
                    shadow-[0_0_30px_rgba(6,182,212,0.35)]
                  "
                />

                <h3 className="text-3xl font-bold mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-lg leading-relaxed">
                  {item.desc}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}