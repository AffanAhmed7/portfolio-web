import React from 'react';
import { motion } from 'framer-motion';
import ExperienceItem from './ExperienceItem';
import './Experience.css';

const EXPERIENCE_DATA = [
  {
    period: "Jul 2026 — Present",
    role: "Web Developer (Intern)",
    org: "Evercove",
    location: "New York, United States — Remote",
    contributions: [
      "Production-hardened the core data model (indexing, foreign keys, delete constraints) for a two-sided consultant/lead platform (Next.js, Prisma, PostgreSQL) and built the role-gated admin dashboard from scratch: KPI reporting, lead-progression analytics, and paginated management.",
      "Shipped consultant invitation, lead creation, and soft-cancel workflows end to end.",
      "Resolved a session-handling bug affecting role-based access and closed a storage-permissions gap exposing private files."
    ],
    tech: ["Next.js", "Prisma", "PostgreSQL"]
  },
  {
    period: "Jun 2026 — Present",
    role: "Full Stack Engineer",
    org: "Horquva — AI Solutions",
    location: "Karachi, Pakistan — Remote",
    contributions: [
      "Build and maintain REST APIs and backend services (Node.js, Express, PostgreSQL/Supabase), including auth and RBAC.",
      "Develop responsive interfaces and reusable components in Next.js and TypeScript.",
      "Contribute to architecture discussions, code reviews, and technical documentation.",
      "Work on OBA Core, mapping AI agent ownership and dependency risk across an organization.",
      "Join client and prospect meetings for technical demos and product Q&A."
    ],
    tech: ["Node.js", "Express", "PostgreSQL", "Supabase", "Next.js", "TypeScript"]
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
