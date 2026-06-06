"use client";
import { motion } from "framer-motion";
import Orb from "./orb";
import Button from "./Button";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden md:pt-24 md:pb-12"
    >
      <Orb />
      <div className="absolute inset-0 grain opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-label text-muted-foreground border-y border-border py-3 mb-12 max-w-3xl"
        >
          <span>
            <span className="text-primary">role:</span> Data Scientist
          </span>
          <span className="text-border">/</span>
          <span>
            <span className="text-primary">year:</span>{" "}
            {new Date().getFullYear()}
          </span>
          <span className="text-border">/</span>
          <span>
            <span className="text-primary">specialization:</span> ML &amp; AI
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-bold text-[clamp(2.8rem,7vw,6rem)] leading-[0.95] tracking-tight"
            >
              Turning Data
              <br />
              Into{" "}
              <span className="text-primary text-glow italic">Decisions.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed"
            >
              Machine Learning Engineer &amp; Data Scientist building
              intelligent systems that scale.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Button variant="glow" href="#projects">
                View My Work
              </Button>
              <Button variant="plain" href="#" icon="↓">
                Download CV
              </Button>
            </motion.div>
          </div>

          <div className="hidden lg:block" />
        </div>
      </div>
    </section>
  );
}
