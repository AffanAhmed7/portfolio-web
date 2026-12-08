import React from 'react';
import { motion } from 'framer-motion';
import ExperienceItem from './ExperienceItem';
import './Experience.css';

const EXPERIENCE_DATA = [
  {
    period: "Jun 2026 — Present",
    role: "Full Stack Engineer",
    org: "Horquva — AI Solutions",
    location: "Karachi, Pakistan — Remote",
    contributions: [
      "Build features end to end across OBA Core, an enterprise platform that helps organizations keep operations running when key people leave — from PostgreSQL schema and Node.js APIs to Next.js interfaces.",
      "Integrate enterprise systems, including Microsoft Entra ID and Google Workspace, for single sign-on and automated data sync, with role-based access control and audit logging.",
      "Build a streaming AI assistant that answers questions about an organization using cited sources, and design the company website, horquva.com.",
      "Take part in code reviews, architecture discussions, and technical documentation.",
      "Represent the product in client, prospect, and investor meetings, including technical demos."
    ],
    tech: ["TypeScript", "Node.js", "Express", "Next.js", "PostgreSQL"]
  },
  {
    period: "Jul 2026 — Nov 2026",
    role: "Web Developer",
    org: "Evercove",
    location: "New York, United States — Remote",
    contributions: [
      "Delivered full-stack features on Evercove's live consulting platform, from database design to user interface, including the consultant vetting system and a support escalation workflow.",
      "Designed the core relational database for consultants, leads, client engagements, hiring, and payments, and led its migration from Neon to Supabase.",
      "Built the Stripe payment system end to end — checkout, refunds, and consultant payouts — with payouts released only after the client has paid and bank details encrypted at rest.",
      "Conducted a security review of the production platform and fixed the vulnerabilities found, including account enumeration, brute-force exposure, and stale-permission authorization flaws.",
      "Developed the administrative dashboard and the client and consultant portals that support the company's daily operations."
    ],
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe", "Supabase"]
  },
  {
    period: "Jul 2025 — Sep 2025",
    role: "Data & Compliance Intern",
    org: "Federal Board of Revenue (FBR)",
    contributions: [
      "Cleaned and validated taxation datasets and produced structured compliance reports used directly across multiple departments."
    ],
    tech: ["Excel", "SQL", "Data Validation", "Compliance Reporting"]
  }
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

export default function Experience() {
  return (
    <section className="exp-section" id="experience" aria-labelledby="exp-heading">
      <div className="exp-container">

        {/* Header */}
        <motion.div
          className="exp-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 id="exp-heading">Experience</h2>
          <span className="exp-subtext">Execution history</span>
        </motion.div>

        {/* Structured Log Blocks Container */}
        <motion.div
          className="exp-log-container"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {EXPERIENCE_DATA.map((entry, idx) => (
            <ExperienceItem
              key={idx}
              entry={entry}
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
}
