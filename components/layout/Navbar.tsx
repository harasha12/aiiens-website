"use client";

import { motion } from "framer-motion";

const navItems = [
  { name: "Home", link: "#home" },
  { name: "Ecosystem", link: "#ecosystem" },
  { name: "Products", link: "#products" },
  { name: "Technology", link: "#technology" },
  { name: "About", link: "#about" },
];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="
        fixed
        top-0
        left-0
        w-full
        z-50
        border-b
        border-white/10
        bg-black/20
        backdrop-blur-2xl
      "
    >
      <div className="max-w-7xl mx-auto h-[80px] px-8 flex items-center justify-between">

        {/* LOGO */}
        <motion.h1
          whileHover={{ scale: 1.05 }}
          className="
            text-4xl
            font-extrabold
            tracking-wide
            cursor-pointer
            bg-gradient-to-r
            from-cyan-300
            via-blue-400
            to-cyan-500
            bg-clip-text
            text-transparent
          "
        >
          AIIENS
        </motion.h1>

        {/* CENTER NAVIGATION */}
        <div className="hidden md:flex items-center gap-5">

          {navItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              whileHover={{
                scale: 1.05,
                y: -2,
              }}
              className="
                px-5
                py-2
                rounded-full
                bg-white/5
                border
                border-white/10
                backdrop-blur-xl
                text-white/80
                hover:text-white
                hover:bg-cyan-400/10
                hover:border-cyan-400/40
                transition
                duration-300
                text-sm
                font-medium
              "
            >
              {item.name}
            </motion.a>
          ))}

        </div>

        {/* GET DEMO BUTTON */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="
            px-7
            py-3
            rounded-full
            bg-gradient-to-r
            from-cyan-400
            to-blue-500
            text-black
            font-semibold
            shadow-[0_0_40px_rgba(6,182,212,0.35)]
            transition
          "
        >
          Get Demo
        </motion.button>

      </div>
    </motion.nav>
  );
}