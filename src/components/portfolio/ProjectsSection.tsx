import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Github } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { SpotlightCard } from './SpotlightCard';
import { Magnetic } from './MagneticButton';

export function ProjectsSection() {
  return (
    <section id="projects" className="border-b border-border/50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lavender">
            Projects
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
            Code & repositories
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Explore my latest repositories, practice builds, and full-stack experiments directly on GitHub.
          </p>
        </motion.div>

        <SpotlightCard delay={0.08} className="mt-10 p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-border bg-secondary/70 text-foreground">
                <FolderGit2 className="h-6 w-6 text-lavender" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  GitHub Portfolio (@ishachib)
                </h3>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  All public repositories, React.js exercises, and full-stack learning projects are hosted on GitHub.
                </p>
              </div>
            </div>

            <Magnetic className="w-full sm:w-auto">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full sm:w-auto flex-shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
              >
                <Github className="h-4 w-4" />
                View GitHub Profile
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
