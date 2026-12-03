"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Blocks,
  PanelsTopLeft,
  ShoppingBag,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Web applications",
    copy: "Thoughtful, responsive product experiences that make complex work feel simple.",
    icon: PanelsTopLeft,
    items: ["Product interfaces", "Dashboards", "Customer portals"],
  },
  {
    number: "02",
    title: "Commerce experiences",
    copy: "Clear storefronts that give products room to shine and customers a smoother path.",
    icon: ShoppingBag,
    items: ["Online stores", "Catalogs", "Checkout journeys"],
  },
  {
    number: "03",
    title: "From idea to launch",
    copy: "A collaborative build process that turns an early brief into a polished digital product.",
    icon: Blocks,
    items: ["Prototyping", "Frontend development", "Launch support"],
  },
];

export function Services() {
  return (
    <section id="services" className="section-pad services-section">
      <div className="site-shell">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">How I can help</p>
            <h2 className="section-title">
              Good ideas deserve <span className="text-gradient">good builds.</span>
            </h2>
          </div>
          <p className="section-copy max-w-[360px] lg:mt-8">
            A practical partner for product teams who value craft, clarity, and
            a direct line from idea to execution.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="service-card group"
              >
                <div className="flex items-start justify-between">
                  <span className="service-icon">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="service-number">{service.number}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="service-link"
                  aria-label={`Discuss ${service.title}`}
                >
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
