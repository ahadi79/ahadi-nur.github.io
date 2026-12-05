import { z } from "zod";
import { experienceSchema, parseContent } from "@/lib/schema";

/** Newest first. */
export const experience = parseContent(
  z.array(experienceSchema),
  [
    {
      role: "Product Marketing & Analytics Intern",
      company: "Cloudly Infotech Ltd.",
      period: "Sep 2026 – Present",
      meta: "Internship · On-site, Dhaka",
      summary:
        "Driven B2B growth and go-to-market operations by conducting strategic market research, competitor analysis, and AI-assisted account intelligence. Built automated Looker Studio dashboards and Python-based research tools while managing CRM data, multi-channel outreach, and campaign optimization. Developed product positioning, SEO strategies, and content frameworks, collaborating across Marketing, Growth, Business, and Engineering teams to execute and track GTM campaigns.",
    },
    {
      role: "Business Analytics Intern",
      company: "Codveda Technologies",
      period: "Oct 2026",
      meta: "Internship · Remote",
      summary:
        "Cleaned and standardized multi-source data, ran exploratory analysis, built Looker Studio and Power BI dashboards with drill-downs, and applied SQL, correlation, regression and A/B testing to business data. The resulting projects are in the project grid.",
    },
    {
      role: "AI Apprentice",
      company: "Intelsense.ai",
      period: "Aug 2024 – Feb 2025",
      meta: "Remote",
      summary:
        "Supported AI development workflows through data annotation and structured data preparation: organised and labelled datasets, maintained quality and consistency, and collaborated on workflow requirements.",
    },
    {
      role: "Social Media Manager",
      company: "African Fashion and Arts Movement",
      period: "Aug 2021 – Nov 2021",
      meta: "Contract · Remote",
      summary:
        "Managed social content, scheduling and audience engagement to support brand campaigns and online visibility.",
    },
  ],
  "experience",
);
