import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";

export function About() {
  return (
    <section id="about" className="bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            About Us
          </span>
          <h2 className="mt-4 text-3xl leading-snug text-navy sm:text-4xl">
            A Workforce Partner Built on
            <span className="text-gradient-gold"> Trust</span>
          </h2>
          <div className="mt-4 h-px w-16 bg-gradient-gold" />
          <p className="mt-6 leading-relaxed text-muted-foreground">
            JANA Workforce Solutions is a professional workforce solutions
            company providing reliable manpower and staffing services across
            Bengaluru. We specialize in security personnel, housekeeping staff,
            office staffing, recruitment, warehouse manpower, facility
            management and business support services.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Our goal is to help businesses build dependable teams while
            delivering professionalism, trust and long-term partnerships.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {["Talent", "Connectivity", "Future"].map((word) => (
              <span
                key={word}
                className="rounded-full border border-gold/30 bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground"
              >
                {word}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="overflow-hidden rounded-lg shadow-card">
            <img
              src={siteConfig.officePhotos[0].src}
              alt={siteConfig.officePhotos[0].alt}
              loading="lazy"
              width={1221}
              height={1080}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
          <div
            aria-hidden
            className="absolute -bottom-4 -left-4 -z-10 h-full w-full rounded-lg border border-gold/40"
          />
        </motion.div>
      </div>
    </section>
  );
}
