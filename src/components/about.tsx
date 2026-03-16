"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Bot, TestTube, Workflow, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const highlights = [
  {
    icon: TestTube,
    title: "Test Automation",
    description:
      "Building robust E2E and API test frameworks with Playwright and Cypress that catch bugs before they reach production.",
  },
  {
    icon: Bot,
    title: "AI Integration",
    description:
      "Leveraging Claude Code, OpenClaw, and custom AI agents to supercharge testing workflows and generate intelligent test plans.",
  },
  {
    icon: Workflow,
    title: "Pipeline Orchestration",
    description:
      "Designing automated pipelines with n8n and CI/CD systems that run tests, analyze results, and report with zero manual effort.",
  },
  {
    icon: Zap,
    title: "Performance Testing",
    description:
      "Load testing APIs and services with K6 to ensure applications handle scale and meet latency requirements.",
  },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative w-full bg-background py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              About Me
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground">
              <p>
                I&apos;m Shehroz Khan, an AI Automation Engineer passionate about
                redefining how software quality is achieved. I work at the
                intersection of test automation and artificial intelligence,
                building systems that don&apos;t just test code — they think about it.
              </p>
              <p>
                I architect end-to-end automation frameworks for
                multi-product SaaS platforms. I also build AI-powered tools —
                from coding assistant plugins that generate TDD plans to
                workflow automations that connect project management, version
                control, and CI/CD pipelines seamlessly.
              </p>
              <p>
                My philosophy is simple: automate the repetitive, focus on the
                creative. Every test framework, every AI agent, every pipeline
                I build exists to free engineers to do what they do best —
                build great software.
              </p>
            </div>
          </motion.div>

          {/* Highlights Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                className={cn(
                  "rounded-xl border border-border bg-card p-5 transition-all duration-300",
                  "hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                )}
              >
                <item.icon className="mb-3 h-8 w-8 text-primary" />
                <h3 className="font-heading text-sm font-semibold text-card-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
