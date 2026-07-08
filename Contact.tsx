import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    value: siteConfig.phoneDisplay,
    href: siteConfig.phoneHref,
    external: false,
  },
  {
    icon: Mail,
    title: "Email Us",
    value: siteConfig.email,
    href: siteConfig.emailHref,
    external: false,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "Chat with us instantly",
    href: siteConfig.whatsappHref,
    external: true,
  },
];

export function Contact() {
  return (
    <section id="contact" className="bg-surface-soft py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Contact
          </span>
          <h2 className="mt-4 text-3xl leading-snug text-navy sm:text-4xl">
            Let's Build Your Team
          </h2>
          <div className="mx-auto mt-4 h-px w-16 bg-gradient-gold" />
          <p className="mt-6 text-muted-foreground">
            Reach us directly — by call, email or WhatsApp. We respond quickly.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {contactCards.map((c, i) => (
            <motion.a
              key={c.title}
              href={c.href}
              target={c.external ? "_blank" : undefined}
              rel={c.external ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="group flex items-center gap-5 rounded-lg border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-card"
            >
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-md bg-gradient-hero p-3.5 text-gold-light transition-transform duration-300 group-hover:scale-110">
                <c.icon className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {c.title}
                </div>
                <div className="mt-1 truncate font-medium text-navy">
                  {c.value}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <motion.a
            href={siteConfig.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55 }}
            className="group flex flex-col justify-between rounded-lg border border-border bg-card p-8 shadow-soft transition-all duration-300 hover:border-gold/40 hover:shadow-card"
          >
            <div>
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-md bg-gradient-hero text-gold-light transition-transform duration-300 group-hover:scale-110">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="text-xl text-navy">Visit Our Office</h3>
              <address className="mt-4 not-italic leading-relaxed text-muted-foreground">
                {siteConfig.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-colors group-hover:text-accent-foreground">
              Open in Google Maps →
            </span>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="overflow-hidden rounded-lg border border-border shadow-soft"
          >
            <iframe
              title="JANA Workforce Solutions office location on Google Maps"
              src={siteConfig.mapsEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full min-h-80 w-full border-0"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
