import React from 'react';
import { motion } from 'framer-motion';
import ExperienceItem from './ExperienceItem';
import './Experience.css';

const EXPERIENCE_DATA = [
  {
    period: "Aug 2026 — Present",
    role: "Full Stack Engineer",
    org: "Horquva — AI Solutions",
    location: "Karachi, Pakistan — Remote",
    contributions: [
      "Build features across the full stack of OBA Core, an enterprise platform that helps organizations keep operations running when key people leave.",
      "Deliver features end to end, from PostgreSQL schema and Node.js APIs to Next.js interfaces, for workflows such as employee offboarding, handover, and ownership verification.",
      "Integrate enterprise systems, including Microsoft Entra ID and Google Workspace, for single sign-on and automated data sync, with role-based access control and audit logging.",
      "Build a streaming AI assistant that answers questions about an organization using cited sources.",
      "Design and build the company website, horquva.com, and represent the product in client and investor meetings."
    ],
    tech: ["TypeScript", "Node.js", "Next.js", "PostgreSQL"]
  },
  {
    period: "Jun 2026 — Jul 2026",
    role: "Web Developer (Intern)",
    org: "Horquva — AI Solutions",
    location: "Karachi, Pakistan — Remote",
    contributions: [
      "Worked on OBA Core, Horquva's platform for mapping AI agents, ownership, and dependencies across an organization.",
      "Built and maintained REST API endpoints in Node.js, Express, and PostgreSQL, including authentication and role-based access control.",
      "Developed responsive, reusable UI components in Next.js and TypeScript.",
      "Took part in code reviews and architecture discussions, and wrote technical documentation for the team.",
      "Supported client and prospect meetings with product demos and answers to technical questions."
    ],
    tech: ["Node.js", "Express", "PostgreSQL", "Next.js", "TypeScript"]
  },
  {
    period: "Oct 2026 — Nov 2026",
    role: "Web Developer",
    org: "Evercove",
    location: "New York, United States — Remote",
    contributions: [
      "Delivered full-stack features on Evercove's live consulting platform, from database design to user interface.",
      "Conducted a security review of the production platform and fixed the vulnerabilities it found, including account enumeration, brute-force exposure, unauthenticated access to live chat, and internal error details visible to users.",
      "Designed and built the consultant vetting system, covering the database schema, validation shared between client and server, secure file uploads with signed receipts, and an accessible multi-step application form.",
      "Developed a support escalation system that hands chatbot conversations to administrators, with role-based access control."
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL"]
  },
  {
    period: "Jul 2026 — Sep 2026",
    role: "Back End Developer (Intern)",
    org: "Evercove",
    location: "New York, United States — Remote",
    contributions: [
      "Took ownership of the platform's data layer and payment infrastructure during the internship.",
      "Designed the core relational database for consultants, leads, client engagements, hiring, and payments.",
      "Led the migration of the production database from Neon to Supabase.",
      "Built the Stripe payment system, including client checkout, refunds, and consultant payouts, with payouts released only after the client has paid and bank details encrypted at rest.",
      "Found and fixed authorization flaws, including the use of stale permissions and the exposure of client billing data to consultants.",
      "Developed the administrative dashboard and the client and consultant portals that support the company's daily operations."
    ],
    tech: ["TypeScript", "Prisma", "PostgreSQL", "Stripe", "Supabase"]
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
