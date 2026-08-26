"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "E2E Test Automation Framework",
    description:
      "Built a comprehensive end-to-end test automation framework using Playwright and TypeScript. Covers critical user journeys, regression suites, and fully integrated CI/CD pipelines for multi-product SaaS platforms.",
    tags: ["Playwright", "TypeScript", "CI/CD", "E2E Testing"],
    color: "from-blue-500/10 to-cyan-500/10",
    borderColor: "hover:border-blue-500/30",
  },
  {
    title: "API Test Automation Suite",
    description:
      "Designed and implemented backend API test automation covering REST and GraphQL endpoints. Validates data integrity, authentication flows, and performance benchmarks across microservices architecture.",
    tags: ["Playwright", "REST", "GraphQL", "API Testing"],
    color: "from-violet-500/10 to-purple-500/10",
    borderColor: "hover:border-violet-500/30",
  },
  {
    title: "Ad Performance Dashboard",
    description:
      "Built stakeholder-facing dashboards that consolidate Google Ads and Meta Ads performance into a single view. Surfaces spend, ROAS, and conversion trends with automated daily delivery, so stakeholders track campaign ROI without digging through platform UIs or spreadsheets.",
    tags: ["Google Ads API", "Meta Ads API", "Dashboards", "Reporting"],
    color: "from-lime-500/10 to-emerald-500/10",
    borderColor: "hover:border-lime-500/30",
  },
  {
    title: "Multi-Source Data Pipeline",
    description:
      "Engineered the ingestion layer behind the reporting dashboards. Handles scheduled pulls from external ad platform APIs, reconciles conflicting schemas and attribution windows across sources, and flags anomalies in spend or delivery before they reach stakeholder reports.",
    tags: ["n8n", "ETL", "Data Integration", "Automation"],
    color: "from-fuchsia-500/10 to-pink-500/10",
    borderColor: "hover:border-fuchsia-500/30",
  },
  {
    title: "AI-Powered QA Plugin Ecosystem",
    description:
      "Developed a plugin ecosystem for AI coding assistants that supercharges QA workflows. Integrates browser automation, project management APIs, and custom skills for test pipelines and intelligent debugging.",
    tags: ["Claude Code", "MCP", "n8n", "AI Automation"],
    color: "from-emerald-500/10 to-teal-500/10",
    borderColor: "hover:border-emerald-500/30",
  },
  {
    title: "TDD Pipeline Generator",
    description:
      "AI-powered TDD development plan generator that extracts specifications from documentation, generates atomic RED-GREEN test steps through an iterative review loop, and registers approved plans automatically.",
    tags: ["AI", "TDD", "Agents", "Automation"],
    color: "from-amber-500/10 to-orange-500/10",
    borderColor: "hover:border-amber-500/30",
  },
  {
    title: "Performance Monitoring Dashboard",
    description:
      "Built a real-time performance monitoring system using K6 that tracks API latency, throughput, and error rates across environments. Generates automated reports with trend analysis and alerts when SLAs are at risk.",
    tags: ["K6", "Performance", "Monitoring", "Dashboards"],
    color: "from-rose-500/10 to-pink-500/10",
    borderColor: "hover:border-rose-500/30",
  },
  {
    title: "Self-Healing Test Infrastructure",
    description:
      "Engineered an intelligent test infrastructure that automatically detects flaky tests, updates broken selectors using AI, and self-recovers from common failures — reducing manual test maintenance by over 60%.",
    tags: ["AI", "Cypress", "Self-Healing", "Infrastructure"],
    color: "from-sky-500/10 to-indigo-500/10",
    borderColor: "hover:border-sky-500/30",
  },
];

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="projects"
      ref={ref}
      className="relative w-full bg-muted/30 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Projects
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Automation frameworks and AI-powered tools I&apos;ve built
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className={cn(
                "group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-300",
                "hover:shadow-xl hover:shadow-primary/5",
                project.borderColor
              )}
            >
              {/* Gradient background */}
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                  project.color
                )}
              />

              <div className="relative z-10">
                <h3 className="font-heading text-xl font-bold text-card-foreground">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-background/50 px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
