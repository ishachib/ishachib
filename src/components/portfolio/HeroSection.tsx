import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { Magnetic } from './MagneticButton';

export function HeroSection() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border/50 pt-12 pb-16 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32"
    >
      {/* Subtle ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-lavender/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl"
          >
            {PROFILE.heroHeading}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-4 text-lg font-medium leading-snug text-foreground/90 sm:text-xl lg:text-2xl"
          >
            {PROFILE.heroSubheadline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            {PROFILE.heroDescription}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
          >
            <Magnetic className="w-full sm:w-auto">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.99]"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4" />
              </button>
            </Magnetic>

            <Magnetic className="w-full sm:w-auto">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-border bg-card/80 px-5 text-sm font-semibold text-foreground backdrop-blur-md transition-colors hover:border-lavender/50 hover:bg-secondary/60"
              >
                <Mail className="h-4 w-4" />
                Get In Touch
              </button>
            </Magnetic>

            <Magnetic strength={0.18} className="w-full sm:w-auto">
              <a
                href={PROFILE.resumeUrl}
                download="Isha_Chib_Resume.pdf"
                className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-border/70 bg-transparent px-4 text-sm font-medium text-muted-foreground transition-colors hover:border-lavender/50 hover:text-foreground"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </Magnetic>
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-8 flex items-center gap-4 text-xs text-muted-foreground"
          >
            <span className="font-medium uppercase tracking-wider text-muted-foreground/70">
              Connect
            </span>
            <div className="h-px w-8 bg-border" />
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
