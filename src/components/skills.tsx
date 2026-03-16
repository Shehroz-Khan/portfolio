"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { 
  TestTube, 
  CheckCircle2, 
  Sparkles, 
  Gauge, 
  Code2, 
  Workflow, 
  Wrench 
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Skill {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const skills: Skill[] = [
  {
    id: "playwright",
    name: "Playwright",
    description: "End-to-end testing framework for modern web apps with cross-browser support",
    icon: <TestTube className="w-6 h-6" />,
    color: "from-green-500/20 to-emerald-500/20 hover:from-green-500/30 hover:to-emerald-500/30"
  },
  {
    id: "cypress",
    name: "Cypress",
    description: "Fast, reliable testing for anything that runs in a browser",
    icon: <CheckCircle2 className="w-6 h-6" />,
    color: "from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30"
  },
  {
    id: "claude",
    name: "Claude Code",
    description: "AI-powered coding assistant for intelligent development workflows",
    icon: <Sparkles className="w-6 h-6" />,
    color: "from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30"
  },
  {
    id: "k6",
    name: "K6",
    description: "Modern load testing tool for engineering teams building reliable systems",
    icon: <Gauge className="w-6 h-6" />,
    color: "from-violet-500/20 to-indigo-500/20 hover:from-violet-500/30 hover:to-indigo-500/30"
  },
  {
    id: "typescript",
    name: "TypeScript",
    description: "Strongly typed programming language that builds on JavaScript",
    icon: <Code2 className="w-6 h-6" />,
    color: "from-blue-500/20 to-sky-500/20 hover:from-blue-500/30 hover:to-sky-500/30"
  },
  {
    id: "javascript",
    name: "JavaScript",
    description: "Dynamic programming language for web development and beyond",
    icon: <Code2 className="w-6 h-6" />,
    color: "from-yellow-500/20 to-amber-500/20 hover:from-yellow-500/30 hover:to-amber-500/30"
  },
  {
    id: "n8n",
    name: "n8n",
    description: "Workflow automation tool for connecting apps and services seamlessly",
    icon: <Workflow className="w-6 h-6" />,
    color: "from-rose-500/20 to-red-500/20 hover:from-rose-500/30 hover:to-red-500/30"
  },
  {
    id: "openclaw",
    name: "OpenClaw",
    description: "Open-source automation framework for modern testing workflows",
    icon: <Wrench className="w-6 h-6" />,
    color: "from-orange-500/20 to-amber-500/20 hover:from-orange-500/30 hover:to-amber-500/30"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 12,
    },
  },
};

interface SkillCardProps {
  skill: Skill;
  className?: string;
}

const SkillCard = React.forwardRef<HTMLDivElement, SkillCardProps>(
  ({ skill, className }, ref) => {
    return (
      <motion.div
        ref={ref}
        variants={itemVariants}
        whileHover={{ 
          scale: 1.03,
          transition: { type: "spring", stiffness: 400, damping: 17 }
        }}
        className={cn(
          "group relative overflow-hidden rounded-xl border border-border bg-gradient-to-br",
          skill.color,
          "p-6 shadow-sm transition-all duration-300",
          "hover:shadow-lg hover:border-blue-500/50 dark:hover:border-blue-400/50",
          className
        )}
      >
        <div className="relative z-10 flex flex-col h-full">
          <motion.div
            className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-background/80 backdrop-blur-sm text-foreground shadow-sm"
            whileHover={{ rotate: [0, -10, 10, -10, 0] }}
            transition={{ duration: 0.5 }}
          >
            {skill.icon}
          </motion.div>
          
          <h3 className="mb-2 text-xl font-bold tracking-tight text-foreground">
            {skill.name}
          </h3>
          
          <p className="text-sm text-muted-foreground leading-relaxed">
            {skill.description}
          </p>
        </div>

        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={false}
        />
      </motion.div>
    );
  }
);

SkillCard.displayName = "SkillCard";

const SkillsSection = () => {
  return (
    <section id="skills" className="w-full min-h-screen bg-background pt-32 pb-24 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
            Tech Stack & Skills
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The technologies I use to build intelligent automation systems
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default function SkillsShowcase() {
  return <SkillsSection />;
}
