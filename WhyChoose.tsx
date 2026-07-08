import { motion } from "framer-motion";
import {
  BadgeCheck,
  UserCheck,
  Award,
  Zap,
  HeartHandshake,
  Handshake,
} from "lucide-react";

const reasons = [
  {
    icon: BadgeCheck,
    title: "Reliable Workforce",
    desc: "Consistent, dependable manpower you can count on every single day.",
  },
  {
    icon: UserCheck,
    title: "Verified Personnel",
    desc: "Every team member is background-checked and thoroughly verified.",
  },
  {
    icon: Award,
    title: "Professional Service",
    desc: "Trained staff who uphold the highest standards of professionalism.",
  },
  {
    icon: Zap,
    title: "Quick Deployment",
    desc: "Rapid staffing turnaround so your operations never slow down.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Focus",
    desc: "Responsive support and solutions tailored to your business.",
  },
  {
    icon: Handshake,
    title: "Trusted Workforce Partner",
    desc: "Long-term partnerships built on transparency and trust.",
  },
];

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero py-24 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-light">
            Why Choose JANA
          </span>
          <h2 className="mt-4 text-3xl leading-snug text-navy-foreground sm:text-4xl">
            The Standard Behind Every Placement
          </h2>
          <div className="mx-auto mt-4 h-px w-16 bg-gradient-gold" />
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
              className="glass-dark group rounded-lg p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-md border border-gold/30 bg-navy-foreground/5 text-gold-light transition-transform duration-300 group-hover:scale-110">
                <r.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg text-navy-foreground">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-foreground/65">
                {r.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
