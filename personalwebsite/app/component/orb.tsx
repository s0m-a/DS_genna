"use client";
import { motion } from "framer-motion";

export default function Orb() {
  return (
    <div className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 w-[700px] h-[700px] hidden md:block">
      <div className="absolute inset-0 rounded-full bg-primary/30 blur-[120px] animate-pulse" />

     
      <motion.div
        className="absolute inset-12 rounded-full border border-primary/40"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, ease: "linear", repeat: Infinity }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary glow-green" />
      </motion.div>

    
      <motion.div
        className="absolute inset-24 rounded-full border border-primary/20"
        animate={{ rotate: -360 }}
        transition={{ duration: 18, ease: "linear", repeat: Infinity }}
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-primary/70" />
      </motion.div>

     
      <motion.div
        className="absolute inset-40 rounded-full border border-primary/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 12, ease: "linear", repeat: Infinity }}
      >
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary/80" />
      </motion.div>

      <div className="absolute inset-56 rounded-full bg-primary/20 blur-2xl" />
    </div>
  );
}
