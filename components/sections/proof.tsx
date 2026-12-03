"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Eye, Layers3, MessageCircle } from "lucide-react";
import { projects } from "@/data/projects";

const proofPoints = [
  {
    icon: Eye,
    title: "See the work",
    copy: "Explore the project visuals and the thinking behind each direction.",
  },
  {
    icon: MessageCircle,
    title: "Talk to the builder",
    copy: "Work directly with the person shaping and building your product.",
  },
  {
    icon: Layers3,
    title: "Make it yours",
    copy: "A flexible process shaped around the brief, team, and product stage.",
  },
];

export function Proof() {
  return (
    <section className="section-pad proof-section">
      <div className="site-shell">
        <div className="proof-panel">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="proof-intro"
          >
            <p className="section-kicker">Built in the open</p>
            <h2>
              The best proof is work you can <span>explore.</span>
            </h2>
            <p>
              No inflated numbers or borrowed quotes. Just a growing collection
              of projects, thoughtful details, and a direct conversation about
              what you need.
            </p>
            <div className="proof-projects" aria-label="Featured projects">
              {projects.map((project) => (
                <a key={project.id} href="#work" className="proof-project-chip">
                  {project.title}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </motion.div>
          <div className="proof-points">
            {proofPoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="proof-point"
                >
                  <span className="proof-point-icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>{point.title}</strong>
                    <small>{point.copy}</small>
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
