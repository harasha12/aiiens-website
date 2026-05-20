"use client";

import { motion } from "framer-motion";

const particles = [
  { x: 100, y: 200 },
  { x: 300, y: 500 },
  { x: 600, y: 150 },
  { x: 900, y: 400 },
  { x: 1200, y: 250 },
  { x: 1400, y: 600 },
  { x: 700, y: 700 },
  { x: 500, y: 350 },
  { x: 1000, y: 100 },
  { x: 200, y: 750 },
  { x: 1300, y: 300 },
  { x: 850, y: 550 },
];

export default function Particles() {
  return (
    <>
      {particles.map((particle, index) => (
        <motion.div
          key={index}
          className="
            absolute
            w-1
            h-1
            bg-cyan-400
            rounded-full
            opacity-30
          "
          initial={{
            x: particle.x,
            y: particle.y,
          }}
          animate={{
            y: [particle.y, particle.y - 80, particle.y],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 5 + index,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
}