"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Linkedin, Mail, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/toast";

// Button Component
const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "default" | "outline" | "ghost";
    size?: "default" | "sm" | "lg";
  }
>(({ className, variant = "default", size = "default", ...props }, ref) => {
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
    ghost: "hover:bg-accent hover:text-accent-foreground",
  };

  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
  };

  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
});
Button.displayName = "Button";

// BlurText Component
interface BlurTextProps {
  text: string;
  delay?: number;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  className?: string;
}

const BlurText: React.FC<BlurTextProps> = ({
  text,
  delay = 50,
  animateBy = "words",
  direction = "top",
  className = "",
}) => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const segments = animateBy === "words" ? text.split(" ") : text.split("");

  return (
    <div ref={ref} className={cn("inline-flex flex-wrap", className)}>
      {segments.map((segment, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            filter: inView ? "blur(0px)" : "blur(10px)",
            opacity: inView ? 1 : 0,
            transform: inView
              ? "translateY(0)"
              : `translateY(${direction === "top" ? "-20px" : "20px"})`,
            transition: `all 0.5s ease-out ${i * delay}ms`,
          }}
        >
          {segment === " " ? "\u00A0" : segment}
          {animateBy === "words" && i < segments.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </div>
  );
};

// Main Portfolio Hero Component
interface PortfolioHeroProps {
  name?: string;
  jobTitle?: string;
  bio?: string;
  primaryCta?: {
    text: string;
    href: string;
    icon?: React.ReactNode;
  };
  secondaryCta?: {
    text: string;
    href: string;
    icon?: React.ReactNode;
  };
  className?: string;
}

const PortfolioHero: React.FC<PortfolioHeroProps> = ({
  name = "Shehroz Khan",
  jobTitle = "AI Automation Engineer",
  bio = "I architect intelligent test automation systems that bridge AI and quality engineering. From end-to-end Playwright frameworks to AI-driven pipelines, I build the infrastructure that keeps software reliable at scale.",
  primaryCta = {
    text: "View My Work",
    href: "#projects",
    icon: <ArrowRight className="ml-2 h-4 w-4" />,
  },
  secondaryCta = {
    text: "Get In Touch",
    href: "#contact",
    icon: <Mail className="mr-2 h-4 w-4" />,
  },
  className,
}) => {
  const { showToast } = useToast();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      className={cn(
        "relative min-h-screen w-full overflow-hidden bg-background text-foreground transition-colors",
        className
      )}
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={cn(
            "absolute left-1/2 top-0 h-[512px] w-[60%] -translate-x-1/2 scale-[2.5] rounded-[50%]",
            "bg-[radial-gradient(ellipse_at_center,_hsl(var(--primary)/.15)_10%,_transparent_60%)]"
          )}
        />
      </div>

      {/* Main Content */}
      <motion.div
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-20 md:px-12"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="mx-auto max-w-4xl text-center">
          {/* Name */}
          <motion.div variants={itemVariants} className="mb-6">
            <BlurText
              text={name}
              delay={80}
              animateBy="letters"
              direction="top"
              className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
            />
          </motion.div>

          {/* Job Title */}
          <motion.div variants={itemVariants} className="mb-8">
            <h2 className="text-xl font-medium text-muted-foreground sm:text-2xl md:text-3xl">
              {jobTitle}
            </h2>
          </motion.div>

          {/* Divider */}
          <motion.div
            variants={itemVariants}
            className="mx-auto mb-8 h-1 w-20 bg-primary"
          />

          {/* Bio */}
          <motion.p
            variants={itemVariants}
            className="mx-auto mb-12 max-w-2xl text-base text-muted-foreground sm:text-lg md:text-xl"
          >
            {bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href={primaryCta.href}
              className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 w-full sm:w-auto"
            >
              {primaryCta.text}
              {primaryCta.icon}
            </a>

            <a
              href={secondaryCta.href}
              className="inline-flex h-11 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground w-full sm:w-auto"
            >
              {secondaryCta.icon}
              {secondaryCta.text}
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="relative z-20 mt-12 flex items-center justify-center gap-6"
          >
            <a
              href="https://www.linkedin.com/in/shehrozkhanqa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <button
              onClick={() => {
                navigator.clipboard.writeText("shehroz.khan@evalonqa.com");
                showToast("Email copied to clipboard!");
              }}
              className="text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
              aria-label="Copy email"
            >
              <Mail className="h-6 w-6" />
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 1.2,
            repeat: Infinity,
            repeatType: "reverse",
            repeatDelay: 0.5,
          }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
          onClick={() => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" })}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-muted-foreground">Scroll</span>
            <div className="h-8 w-5 rounded-full border-2 border-muted-foreground/30">
              <div className="mx-auto mt-1.5 h-1.5 w-1.5 rounded-full bg-muted-foreground/50" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default PortfolioHero;
