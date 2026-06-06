"use client"
import { motion, useScroll, useTransform } from "framer-motion";
import Button from "./Button";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const {scrollY} = useScroll();

    const backdropBlur = useTransform(scrollY, [0, 20], [0, 12]);
    const bgOpacity = useTransform(scrollY, [0, 20], [0, 0.6]);
    const borderOpacity = useTransform(scrollY, [0, 20], [0, 0.6]);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        backdropFilter: useTransform(backdropBlur, (v) => `blur(${v}px)`),
        borderBottomColor: useTransform(
          borderOpacity,
          (v) => `rgba(255,255,255,${v})`
        ),
      }}
      className="fixed top-0 left-0 right-0 z-50 border-b"
    >
      <motion.div
        style={{ opacity: bgOpacity }}
        className="absolute inset-0 bg-background -z-10"
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <a
          href="#hero"
          className="font-display text-2xl font-bold tracking-tight"
        >
          OM<span className="text-primary">.</span>
        </a>
        <div className="hidden md:flex items-center gap-10">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 group"
            >
              <span className="font-mono-label text-primary/60">0{i + 1}</span>
              <span>{l.label}</span>
            </a>
          ))}
        </div>
        <Button
          variant="plain"
          href="#contact"
          icon="↓"
          className="hidden md:inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
        >
          Let&apos;s talk
        </Button>
      </div>
    </motion.nav>
  );
}
