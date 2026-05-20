"use client";

import { motion } from "framer-motion";

const stats = [
  {
    number: "10K+",
    label: "Active AI Users",
  },
  {
    number: "25+",
    label: "AI Systems",
  },
  {
    number: "99.9%",
    label: "Infrastructure Uptime",
  },
  {
    number: "24/7",
    label: "AI Monitoring",
  },
];

export default function Stats() {
  return (
    <section id="stats" className="relative py-24 px-6 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              className="
                p-8
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-2xl
                text-center
                relative
                overflow-hidden
                group
              "
            >

              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-cyan-500/10 blur-3xl" />

              <div className="relative z-10">

                <h2 className="text-5xl font-black bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
                  {item.number}
                </h2>

                <p className="mt-4 text-gray-400 text-lg">
                  {item.label}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}