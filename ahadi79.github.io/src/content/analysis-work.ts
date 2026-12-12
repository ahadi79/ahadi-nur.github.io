import { z } from "zod";
import { analysisWorkSchema, parseContent } from "@/lib/schema";

export const analysisWork = parseContent(
  z.array(analysisWorkSchema),
  [
    {
      icon: "briefcase",
      domain: "Business Analysis",
      title: "Hospital Appointment Booking Analysis",
      analysed:
        "a fictional hospital booking problem into stakeholders, process flows, requirements, user stories and UAT traceability.",
      tags: ["BRD", "Process Mapping", "UAT", "Traceability"],
    },
    {
      icon: "briefcase",
      domain: "Business Analysis",
      title: "Inventory & Procurement Management System (IPMS)",
      analysed:
        "a fictional distributor's fragmented inventory and purchasing processes into a reviewed, traceable requirements pack with 24 functional requirements and 32 UAT scenarios.",
      tags: ["Process Analysis", "Requirements Review", "BRD", "UAT"],
    },
    {
      icon: "chart",
      domain: "Product Analysis",
      title: "TaskFlow Seat Wall Upgrade",
      analysed:
        "10,000 fictional SaaS upgrade flows to find role and billing friction behind a 19.8% conversion rate, then size an MVP and its experiment.",
      tags: [
        "Funnel Analysis",
        "Root Cause",
        "Opportunity Sizing",
        "PRD & Experiment Design",
      ],
    },
    {
      icon: "chart",
      domain: "Profitability",
      title: "Profitability & Cost Analysis",
      analysed:
        "sales, COGS, expense and budget data to find where profit really comes from.",
      tags: ["KPI Design", "Budget vs Actual", "Tableau"],
    },
    {
      icon: "database",
      domain: "Customer Churn",
      title: "Churn Segmentation with SQL",
      analysed:
        "3,333 customer records to compare churn by service-call count, plan status, usage, and state.",
      tags: ["SQLite", "CTEs", "Query Optimization"],
    },
    {
      icon: "scale",
      domain: "Statistical Inference",
      title: "Customer Churn Evidence & Uncertainty",
      analysed:
        "service-call and international-plan relationships with churn using hypothesis tests, confidence intervals, and effect sizes.",
      tags: ["Welch t-test", "Chi-square", "Confidence Intervals"],
    },
    {
      icon: "scale",
      domain: "Retention Strategy",
      title: "Capacity-Constrained Retention Scenarios",
      analysed:
        "eight outreach scenarios under changing cost, success-rate, customer-value, and capacity assumptions.",
      tags: ["Scenario Analysis", "Optimization", "Decision Support"],
    },
  ],
  "analysis work",
);
