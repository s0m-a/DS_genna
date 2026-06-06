
import { motion } from "framer-motion";
import { SectionLabel } from "./SectionLabel";

const skills = [
  "Python",
  "TensorFlow",
  "PyTorch",
  "SQL",
  "Spark",
  "Docker",
  "Scikit-learn",
  "Tableau",
  "R",
  "LLMs",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-32 max-w-7xl mx-auto px-6 lg:px-10"
    >
      <SectionLabel num="01" label="About" />

      <div className="grid lg:grid-cols-[0.85fr_1fr] gap-14 items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-2 rounded-3xl bg-primary/20 blur-2xl" />
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-primary/30 bg-gradient-to-br from-surface to-background">
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-[10rem] font-display font-bold text-primary/20">
                OG
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end font-mono-label">
              <span className="text-primary">live</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            I build models that{" "}
            <span className="text-primary italic">earn their keep.</span>
          </h2>
          <div className="mt-8 space-y-5 text-muted-foreground text-lg leading-relaxed">
            <p>
              I&apos;m a data scientist obsessed with the moment a model leaves
              the notebook and starts changing how a business operates. My
              background spans statistics, Computer Science, and applied
              machine learning across Business, retail, and SaaS.
            </p>
            <p>
              From feature engineering to production deployment, I design
              end-to-end ML pipelines that are monitored, versioned, and
              accountable. I care about the boring parts data quality, drift,
              latency because that&apos;s what makes intelligent systems
              actually useful.
            </p>
            <p>
              When I&apos;m not training models, I&apos;m writing about applied
              AI and contributing to open-source tooling for reproducible ML
              workflows.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-2.5">
            {skills.map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="px-4 py-1.5 rounded-full border border-border bg-surface text-sm text-foreground/90 hover:border-primary hover:text-primary hover:shadow-[0_0_20px_-5px_var(--color-primary)] transition-all"
              >
                {s}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="mt-24 flex items-center gap-6">
        <div className="h-px flex-1 bg-border" />
        <p className="font-mono-label text-muted-foreground">
          Currently open to new opportunities{" "}
          <span className="text-primary">✦</span>
        </p>
        <div className="h-px flex-1 bg-border" />
      </div>
    </section>
  );
}
