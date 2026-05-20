"use client";

import { motion } from "framer-motion";

const footerLinks = [
  "Home",
  "Ecosystem",
  "Technology",
  "About",
  "Contact",
];

export default function Footer() {
  return (
    <footer id="contact" className="relative pt-32 pb-10 px-6 overflow-hidden border-t border-white/10">

      {/* Background Glow */}
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* TOP */}
        <div className="grid lg:grid-cols-2 gap-16 pb-16 border-b border-white/10">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <h2
              className="
                text-5xl
                font-black
                bg-gradient-to-r
                from-cyan-300
                via-blue-400
                to-cyan-500
                bg-clip-text
                text-transparent
                mb-6
              "
            >
              AIIENS
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
              Building intelligent AI infrastructure for healthcare,
              automation, cloud computing and next-generation digital ecosystems.
            </p>

          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="flex flex-col lg:items-end"
          >

            <h3 className="text-2xl font-bold mb-8">
              Quick Links
            </h3>

            <div className="flex flex-col gap-5">

              {footerLinks.map((item, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ x: 8 }}
                  className="
                    text-gray-400
                    hover:text-cyan-400
                    transition
                    text-lg
                  "
                >
                  {item}
                </motion.a>
              ))}

            </div>

          </motion.div>

        </div>

        {/* BOTTOM */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6">

          <p className="text-gray-500 text-sm">
            © 2026 AIIENS. All rights reserved.
          </p>

          {/* SOCIALS */}
          <div className="flex items-center gap-5">

            {["X", "LinkedIn", "GitHub", "Instagram"].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                whileHover={{
                  y: -3,
                  scale: 1.05,
                }}
                className="
                  px-5
                  py-2
                  rounded-full
                  border
                  border-white/10
                  bg-white/5
                  backdrop-blur-xl
                  text-gray-300
                  hover:text-cyan-400
                  transition
                "
              >
                {item}
              </motion.a>
            ))}

          </div>

        </div>

      </div>

    </footer>
  );
}