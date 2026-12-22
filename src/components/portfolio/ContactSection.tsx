import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { toast } from 'sonner';
import { PROFILE } from '@/data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Could not copy email');
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lavender">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
              Let's connect
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Whether you have a project idea, an internship or developer opportunity, or just want to say hello, feel free to reach out.
            </p>
          </motion.div>

          {/* Quick Availability Status */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-foreground backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Available for internships &amp; developer roles</span>
          </motion.div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {/* Email Card with One-Click Copy + Mailto */}
          <SpotlightCard delay={0.04} className="p-5">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex min-w-0 w-full sm:w-auto items-center gap-3.5"
              >
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-secondary/70 text-foreground">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">Email</p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-foreground hover:text-lavender transition-colors">
                    {PROFILE.email}
                  </p>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex h-10 sm:h-9 w-full sm:w-auto justify-center flex-shrink-0 items-center gap-1.5 rounded-lg border border-border/80 bg-background/70 px-3 text-xs font-medium text-foreground transition-colors hover:border-lavender/50 hover:bg-secondary/70"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </SpotlightCard>

          <SpotlightCard delay={0.08} className="p-5">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-secondary/70 text-foreground">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">LinkedIn</p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-foreground">
                    linkedin.com/in/isha-chib-864955379
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
            </a>
          </SpotlightCard>

          <SpotlightCard delay={0.12} className="p-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-secondary/70 text-foreground">
                  <Github className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">GitHub</p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-foreground">
                    github.com/ishachib
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
            </a>
          </SpotlightCard>

          <SpotlightCard delay={0.16} className="p-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-secondary/70 text-foreground">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Location</p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {PROFILE.shortLocation}
                </p>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
