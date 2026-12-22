import { motion } from 'framer-motion';
import { SKILL_CATEGORIES, type SkillIconKey } from '@/data/portfolio';
import { TechIcon } from './TechIcons';
import { SpotlightCard } from './SpotlightCard';

const SKILL_DETAILS: Record<
  SkillIconKey,
  { tagline: string; accent: string; spotlight: string }
> = {
  html5: {
    tagline: 'Semantic markup & accessible document structure',
    accent: 'hover:border-[#E34F26]/45',
    spotlight: 'rgba(227, 79, 38, 0.14)',
  },
  css3: {
    tagline: 'Responsive layouts, Flexbox, Grid & modern styling',
    accent: 'hover:border-[#1572B6]/45',
    spotlight: 'rgba(21, 114, 182, 0.14)',
  },
  javascript: {
    tagline: 'ES6+ syntax, DOM manipulation & asynchronous logic',
    accent: 'hover:border-[#F7DF1E]/45',
    spotlight: 'rgba(247, 223, 30, 0.12)',
  },
  react: {
    tagline: 'Reusable components, hooks & interactive state',
    accent: 'hover:border-[#61DAFB]/45',
    spotlight: 'rgba(97, 218, 251, 0.14)',
  },
  mysql: {
    tagline: 'Structured relational tables, joins & CRUD queries',
    accent: 'hover:border-[#00758F]/45',
    spotlight: 'rgba(0, 117, 143, 0.16)',
  },
  postgresql: {
    tagline: 'Scalable SQL modeling, constraints & indexing',
    accent: 'hover:border-[#336791]/45',
    spotlight: 'rgba(51, 103, 145, 0.16)',
  },
  fullstack: {
    tagline: 'End-to-end web architecture from UI to database',
    accent: 'hover:border-lavender/50',
    spotlight: 'rgba(196, 173, 245, 0.14)',
  },
  ai: {
    tagline: 'Exploring intelligent workflows & modern AI tools',
    accent: 'hover:border-lavender/50',
    spotlight: 'rgba(196, 173, 245, 0.14)',
  },
  uiux: {
    tagline: 'Clean visual hierarchy, usability & user flows',
    accent: 'hover:border-lavender/50',
    spotlight: 'rgba(196, 173, 245, 0.14)',
  },
  data: {
    tagline: 'Extracting insights & patterns from structured data',
    accent: 'hover:border-lavender/50',
    spotlight: 'rgba(196, 173, 245, 0.14)',
  },
};

export function SkillsSection() {
  const allSkills = SKILL_CATEGORIES.flatMap((category) =>
    category.skills.map((skill) => ({
      ...skill,
      categoryTitle: category.title,
    })),
  );

  return (
    <section id="skills" className="border-b border-border/50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lavender">
            Technical Skills
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
            Technologies & areas of interest
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Core tools and foundations across frontend interfaces, relational databases, and full-stack web development.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {allSkills.map((skill, idx) => {
            const detail = SKILL_DETAILS[skill.icon];
            return (
              <SpotlightCard
                key={skill.name}
                delay={idx * 0.04}
                spotlightColor={detail.spotlight}
                className={`p-5 ${detail.accent}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border/80 bg-secondary/75 transition-transform duration-200 group-hover:scale-105">
                    <TechIcon type={skill.icon} className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-border/70 bg-background/70 px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                    {skill.categoryTitle}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-base font-semibold text-foreground">
                    {skill.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {detail.tagline}
                  </p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
