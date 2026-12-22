import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '@/data/portfolio';

export function EducationSection() {
  return (
    <section id="education" className="border-b border-border/50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lavender">
            Education
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
            Academic background
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Building a strong academic foundation in computer applications and software engineering.
          </p>
        </motion.div>

        <div className="relative mt-12 space-y-8 pl-6 sm:pl-8 before:absolute before:top-2 before:bottom-2 before:left-[9px] sm:before:left-[11px] before:w-px before:bg-border">
          {EDUCATION.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline node */}
              <div className="absolute -left-6 sm:-left-8 top-1.5 flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full border border-lavender/60 bg-background">
                <span className="h-2 w-2 rounded-full bg-lavender" />
              </div>

              <div className="rounded-2xl border border-border/70 bg-card/60 p-6 backdrop-blur-md transition-colors hover:border-lavender/40">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="hidden h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-border bg-secondary/70 sm:flex">
                      <GraduationCap className="h-5 w-5 text-foreground" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{item.degree}</h3>
                      <p className="mt-1 text-sm font-medium text-foreground/85">
                        {item.institution}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-secondary/60 px-3 py-1 text-xs font-medium text-secondary-foreground">
                    <Calendar className="h-3.5 w-3.5 text-lavender" />
                    {item.period}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {item.location}
                  </span>
                  {item.note && (
                    <span className="rounded-md border border-border/60 bg-background/60 px-2.5 py-0.5 text-[11px] text-muted-foreground">
                      Note: {item.note}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
