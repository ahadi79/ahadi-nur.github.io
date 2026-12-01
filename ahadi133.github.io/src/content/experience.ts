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
        "Market and GTM Intelligence: conducted B2B market research, competitor analysis, account intelligence and strategic segmentation. Growth and Marketing Analytics: managed prospect research, CRM data and multi-channel outreach, built automated Looker Studio dashboards and developed campaign optimization strategies. Product Marketing and Content Strategy: developed product positioning, SEO strategies, website content frameworks and content campaigns. Marketing Automation and AI Workflows: built Python-based research automation tools and used AI-assisted account intelligence and market research workflows. GTM and Cross-Functional Operations: supported GTM planning, campaign execution, project tracking and performance reporting with Marketing, Growth, Business and Engineering teams.",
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
