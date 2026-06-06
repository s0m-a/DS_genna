import { motion } from "framer-motion";

export function SectionLabel({ num, label }: { num: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex items-center gap-4 mb-12"
    >
      <span className="font-mono-label text-primary">
        {num} / {label}
      </span>
      <div className="h-px flex-1 bg-gradient-to-r from-primary/60 to-transparent max-w-[120px]" />
    </motion.div>
  );
}