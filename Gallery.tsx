import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import stockSecurity from "@/assets/stock-security.jpg";
import stockHousekeeping from "@/assets/stock-housekeeping.jpg";
import stockOffice from "@/assets/stock-office.jpg";
import stockWarehouse from "@/assets/stock-warehouse.jpg";

// ─────────────────────────────────────────────────────────────
// EDIT the gallery here. To replace a representational image
// with a real photo, swap the `src` and set `representational: false`.
// ─────────────────────────────────────────────────────────────
const galleryItems = [
  {
    src: siteConfig.officePhotos[0].src,
    alt: siteConfig.officePhotos[0].alt,
    label: "Our Office",
    representational: false,
  },
  {
    src: siteConfig.officePhotos[1].src,
    alt: siteConfig.officePhotos[1].alt,
    label: "Our Office",
    representational: false,
  },
  {
    src: stockSecurity,
    alt: "Security services — representational image",
    label: "Security Services",
    representational: true,
  },
  {
    src: stockHousekeeping,
    alt: "Housekeeping services — representational image",
    label: "Housekeeping",
    representational: true,
  },
  {
    src: stockOffice,
    alt: "Office staffing — representational image",
    label: "Office Staffing",
    representational: true,
  },
  {
    src: stockWarehouse,
    alt: "Warehouse manpower — representational image",
    label: "Warehouse Manpower",
    representational: true,
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Gallery
          </span>
          <h2 className="mt-4 text-3xl leading-snug text-navy sm:text-4xl">
            A Glimpse of JANA
          </h2>
          <div className="mx-auto mt-4 h-px w-16 bg-gradient-gold" />
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, i) => (
            <motion.figure
              key={item.alt}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
              className="group relative overflow-hidden rounded-lg shadow-soft"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                width={1024}
                height={768}
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-navy-deep/85 via-navy-deep/30 to-transparent p-5 pt-16">
                <span className="font-display text-sm tracking-wide text-navy-foreground">
                  {item.label}
                </span>
                {item.representational && (
                  <span className="rounded-full bg-navy-foreground/10 px-2.5 py-0.5 text-[0.6rem] font-medium uppercase tracking-wider text-navy-foreground/70 backdrop-blur-sm">
                    Representational
                  </span>
                )}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
