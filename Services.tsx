import { motion } from "framer-motion";
import {
  ShieldCheck,
  Sparkles,
  Briefcase,
  UserRound,
  Keyboard,
  Car,
  Warehouse,
  UserSearch,
  Building2,
} from "lucide-react";

// EDIT services here — icon, title, description.
const services = [
  {
    icon: ShieldCheck,
    title: "Security Guards",
    desc: "Trained and verified security personnel for offices, residences and commercial premises.",
  },
  {
    icon: Sparkles,
    title: "Housekeeping Services",
    desc: "Professional housekeeping staff who keep your workspaces spotless and welcoming.",
  },
  {
    icon: Briefcase,
    title: "Office Staff",
    desc: "Dependable office support staff to keep your daily operations running smoothly.",
  },
  {
    icon: UserRound,
    title: "Receptionists",
    desc: "Courteous front-desk professionals who create the right first impression.",
  },
  {
    icon: Keyboard,
    title: "Data Entry Operators",
    desc: "Accurate and efficient data entry operators for your back-office needs.",
  },
  {
    icon: Car,
    title: "Drivers",
    desc: "Experienced, background-verified drivers for corporate and personal requirements.",
  },
  {
    icon: Warehouse,
    title: "Warehouse Staff",
    desc: "Skilled warehouse manpower for loading, inventory and logistics support.",
  },
  {
    icon: UserSearch,
    title: "Recruitment Services",
    desc: "End-to-end recruitment support to help you find the right talent, faster.",
  },
  {
    icon: Building2,
    title: "Facility Management",
    desc: "Complete facility management so your premises stay efficient and well-maintained.",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-surface-soft py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Our Services
          </span>
          <h2 className="mt-4 text-3xl leading-snug text-navy sm:text-4xl">
            Workforce Services for Every Business Need
          </h2>
          <div className="mx-auto mt-4 h-px w-16 bg-gradient-gold" />
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
              className="group rounded-lg border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-card"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-md bg-gradient-hero text-gold-light transition-transform duration-300 group-hover:scale-110">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg text-navy">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
