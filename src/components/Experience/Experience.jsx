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
      "Build and maintain REST APIs and backend services (Node.js, Express, PostgreSQL/Supabase), including auth and RBAC.",
      "Develop responsive interfaces and reusable components in Next.js and TypeScript.",
      "Contribute to architecture discussions, code reviews, and technical documentation.",
      "Work on OBA Core, mapping AI agent ownership and dependency risk across an organization.",
      "Join client and prospect meetings for technical demos and product Q&A."
    ],
    tech: ["Node.js", "Express", "PostgreSQL", "Supabase", "Next.js", "TypeScript"]
  },
  {
    period: "Jul 2026 — Present",
    role: "Web Developer (Intern)",
    org: "Evercove",
    location: "New York, United States — Remote",
    contributions: [
      "Designed a 19-model PostgreSQL schema using Prisma/Supabase and built the admin dashboard from scratch, including lead pipeline management, consultant/client management, engagement tracking, and role-based sub-admin permissions.",
      "Built end-to-end Stripe payment infrastructure supporting client checkout, admin-raised invoices, refunds, and automated consultant payouts through Stripe Connect, with secure bank-detail storage.",
      "Developed client and consultant portals for enquiry review, engagement and deliverable tracking, and invoicing.",
      "Unified the admin, client, and consultant experiences through a shared design system to maintain a consistent and scalable product interface."
    ],
    tech: ["Next.js", "Prisma", "PostgreSQL", "Stripe", "Supabase"]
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
