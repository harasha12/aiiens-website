"use client";

import { motion } from "framer-motion";

const techStack = [
  "Python",
  "TensorFlow",
  "PyTorch",
  "Next.js",
  "Node.js",
  "AWS",
  "Docker",
  "Kubernetes",
];

export default function Technology() {
  return (
    <section id="technology" className="relative py-32 px-6 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-blue-500/10 blur-[140px] rounded-full" />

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
            Technology Stack
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            Powered By Modern AI Infrastructure
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            AIIENS leverages advanced AI frameworks and cloud-native
            infrastructure to build scalable intelligent systems.
          </p>

        </motion.div>

        {/* TECH GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {techStack.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.05,
              }}
              className="
                group
                relative
                p-8
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-2xl
                flex
                items-center
                justify-center
                overflow-hidden
              "
            >

              {/* Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-cyan-500/10 blur-3xl" />

              <h3
                className="
                  relative
                  z-10
                  text-2xl
                  font-bold
                  text-white
                "
              >
                {tech}
              </h3>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}