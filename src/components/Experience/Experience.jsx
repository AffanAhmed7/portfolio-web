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
      "Full-stack engineer on OBA Core, an enterprise platform that models an organization as a dependency graph of people, systems, and AI agents to identify single points of failure.",
      "Implemented enterprise SSO with Microsoft Entra ID (OIDC with PKCE) and Google Workspace, backed by RBAC, audit logging, and AES-GCM encryption of third-party credentials.",
      "Built data connectors for Microsoft Graph, the Google Admin Directory API, and n8n, running asynchronous syncs on pg-boss job queues with partial-failure handling.",
      "Optimized the database write path to cut cold-sync time from 23s to 2.5s, and validated the dependency graph at 20,000 nodes on PostgreSQL.",
      "Built an LLM-powered assistant with tool calling, real-time streaming over SSE, and source-cited answers, and built horquva.com in Next.js, React, and Tailwind CSS with automated end-to-end and accessibility testing in Playwright.",
      "Started on the platform's foundational REST APIs and reusable React/Next.js components, and now present its architecture and capabilities in client and investor meetings."
    ],
    tech: ["TypeScript", "Node.js", "Next.js", "PostgreSQL", "Supabase", "Playwright"]
  },
  {
    period: "Jul 2026 — Nov 2026",
    role: "Web Developer",
    org: "Evercove",
    location: "New York, United States — Remote",
    contributions: [
      "Took ownership of the platform's data layer and payment infrastructure, designing the core relational database for consultants, leads, client engagements, hiring, and payments, and leading its migration from Neon to Supabase.",
      "Built the Stripe payment system end to end — checkout, refunds, and consultant payouts — with payouts released only after the client has paid and bank details encrypted at rest.",
      "Ran a security review of the production platform and hardened it against account enumeration, brute-force attacks, and unauthenticated session access, using rate limiting, security headers, and sanitized API error responses.",
      "Designed and built the consultant vetting pipeline end to end: Prisma schema, validation shared by client and server, signed per-file upload receipts with request size limits, and an accessible multi-step form with upload progress and retry.",
      "Built a support escalation inbox that hands chatbot conversations to administrators to claim and reply, with role-based access control based on sub-admin permissions.",
      "Found and fixed authorization flaws, including stale permissions and exposure of client billing data to consultants, and developed the administrative dashboard and client/consultant portals powering daily operations.",
      "Designed the data model for the consultant scorecard, with test fixtures and automated checks against the expected results."
    ],
    tech: ["TypeScript", "Prisma", "PostgreSQL", "Supabase", "Stripe"]
  },
  {
    period: "Jul 2025 — Sep 2025",
    role: "Intern",
    org: "Federal Board of Revenue (FBR)",
    contributions: [
      "Processed and validated large-scale taxation datasets, ensuring accuracy and consistency across structured financial records and reports.",
      "Analyzed tabular financial data to identify discrepancies, resolve data inconsistencies, and support internal reporting and compliance workflows.",
      "Collaborated with administrative teams to improve record-handling processes and reduce manual inefficiencies in data management."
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
