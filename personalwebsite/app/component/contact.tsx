import { motion } from "framer-motion";
import { useState } from "react";
import { SectionLabel } from "./SectionLabel";

const socials = ["GitHub", "LinkedIn", "Kaggle", "Twitter"];

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="relative py-32 max-w-7xl mx-auto px-6 lg:px-10"
    >
      <SectionLabel num="03" label="Contact" />

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mr-40"
        >
          <div className="absolute -top-6 -left-6 w-15 h-15 rounded-full border border-primary/60">
            <div className="absolute inset-3 rounded-full bg-primary/20 blur-xl" />
          </div>
          <h3 className="font-display font-bold text-[clamp(2rem,8vw,6rem)] leading-[0.85] tracking-tight">
            LET&apos;S
            <br />
            BUILD
            <br />
            <span className="text-primary italic">SOME</span>THING
            <br />
            SMART.
          </h3>
          <p className="mt-10 max-w-md text-muted-foreground text-lg">
            Have a problem worth modelling? I respond within 24 hours.
          </p>
        </motion.div>

        
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {[
              { id: "name", label: "Full Name", type: "text" },
              { id: "email", label: "Email", type: "email" },
            ].map((f) => (
              <div
                key={f.id}
                className="border-b border-border focus-within:border-primary transition-colors"
              >
                <label className="font-mono-label text-muted-foreground">
                  {f.label}
                </label>
                <input
                  required
                  name={f.id}
                  type={f.type}
                  className="block w-full bg-transparent py-3 text-lg text-foreground outline-none placeholder:text-muted-foreground/40"
                  placeholder={
                    f.type === "email" ? "you@domain.com" : "Your name"
                  }
                />
              </div>
            ))}

            <div className="border-b border-border focus-within:border-primary transition-colors">
              <label className="font-mono-label text-muted-foreground">
                Subject
              </label>
              <select
                required
                name="subject"
                defaultValue=""
                className="block w-full bg-transparent py-3 text-lg text-foreground outline-none"
              >
                <option value="" disabled className="bg-background">
                  Select a topic
                </option>
                <option className="bg-background">Job Opportunity</option>
                <option className="bg-background">Collaboration</option>
                <option className="bg-background">Consulting</option>
                <option className="bg-background">Other</option>
              </select>
            </div>

            <div className="border-b border-border focus-within:border-primary transition-colors">
              <label className="font-mono-label text-muted-foreground">
                Message
              </label>
              <textarea
                required
                name="message"
                rows={4}
                className="block w-full bg-transparent py-3 text-lg text-foreground outline-none resize-none placeholder:text-muted-foreground/40"
                placeholder="Tell me about the problem..."
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <p className="font-mono-label text-muted-foreground">
                {status === "sent" ? (
                  <span className="text-primary">Message sent ✦</span>
                ) : status === "error" ? (
                  <span className="text-red-500">Something went wrong — try again</span>
                ) : status === "sending" ? (
                  "Sending…"
                ) : (
                  "All fields required"
                )}
              </p>
              <button
                type="submit"
                disabled={status === "sending"}
                className="group h-14 w-14 rounded-full bg-primary text-primary-foreground grid place-items-center text-2xl glow-green hover:scale-110 transition-transform disabled:opacity-50 disabled:hover:scale-100"
                aria-label="Send"
              >
                <span className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </button>
            </div>
          </motion.form>

      </div>

      {/* Availability blocks */}
      <div className="mt-24 grid sm:grid-cols-2 gap-5">
        {[
          {
            kicker: "status",
            title: "Available Remotely",
            detail: "Open for full-time & contract — Jan 2026 →",
          },
          {
            kicker: "location",
            title: "Based in Lisbon",
            detail: "UTC+0 / Working across EU & US time zones",
          },
        ].map((b) => (
          <div
            key={b.title}
            className="p-7 rounded-2xl border border-border bg-surface"
          >
            <p className="font-mono-label text-primary">{b.kicker}</p>
            <p className="font-display text-2xl font-bold mt-3">{b.title}</p>
            <p className="font-mono text-xs text-muted-foreground mt-2">
              {b.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Socials */}
      <div className="mt-16 pt-8 border-t border-border flex flex-wrap items-center justify-between gap-6">
        <p className="font-display text-2xl font-bold">
          OG<span className="text-primary">.</span>
        </p>
        <div className="flex flex-wrap items-center divide-x divide-border">
          {socials.map((s) => (
            <a
              key={s}
              href="#"
              className="px-5 first:pl-0 last:pr-0 text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
              {s}
            </a>
          ))}
        </div>
        <p className="font-mono-label text-muted-foreground">
          © 2026 — Built with intent ·{" "}
          <a
            href="/admin"
            className="text-muted-foreground/50 hover:text-primary transition-colors"
          >
            Admin
          </a>
        </p>
      </div>
    </section>
  );
}
