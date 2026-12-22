import { motion } from 'framer-motion';
import { Code2, Database, Layers, Server, Sparkles, TrendingUp } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, PROFILE } from '@/data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const ICON_MAP = {
  Code2,
  Layers,
  Server,
  Database,
  Sparkles,
  TrendingUp,
} as const;

export function AboutSection() {
  return (
    <section id="about" className="border-b border-border/50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lavender">
              About Me
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
              Focused on clean code, thoughtful UX, and continuous growth.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {PROFILE.summary}
            </p>

            <div className="mt-6 rounded-xl border border-border/70 bg-card/60 p-4 backdrop-blur-md">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Current Focus
              </p>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {PROFILE.title}
              </p>
            </div>
          </motion.div>

          {/* Highlight Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <SpotlightCard
                  key={item.id}
                  delay={idx * 0.05}
                  className="p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary/70 text-foreground transition-colors group-hover:border-lavender/40">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {item.description}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
