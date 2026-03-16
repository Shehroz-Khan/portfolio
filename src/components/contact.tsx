"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/toast";

const contactLinks = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shehrozkhanqa",
    description: "Let's connect professionally",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:shehroz.khan@evalonqa.com",
    description: "shehroz.khan@evalonqa.com",
  },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { showToast } = useToast();

  return (
    <section
      id="contact"
      ref={ref}
      className="relative w-full bg-muted/30 py-24 md:py-32"
    >
      <div className="mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Get In Touch
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Interested in working together or just want to say hello? I&apos;d
            love to hear from you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          {contactLinks.map((link) => {
            const isEmail = link.href.startsWith("mailto:");
            const handleClick = isEmail
              ? (e: React.MouseEvent) => {
                  e.preventDefault();
                  navigator.clipboard.writeText("shehroz.khan@evalonqa.com");
                  showToast("Email copied to clipboard!");
                }
              : undefined;

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={handleClick}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={cn(
                  "group flex w-full items-center gap-4 rounded-xl border border-border bg-card p-5 transition-all duration-300 sm:w-auto sm:min-w-[280px] cursor-pointer",
                  "hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                )}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <link.icon className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1 font-heading text-sm font-semibold text-card-foreground">
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {link.description}
                  </p>
                </div>
              </a>
            );
          })}
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mx-auto mt-24 max-w-6xl border-t border-border px-6 pt-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Shehroz Khan. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/60">
            Built with Next.js, Tailwind CSS & AI
          </p>
        </div>
      </div>
    </section>
  );
}
