import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '@/data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export function CertificationsSection() {
  return (
    <section id="certifications" className="border-b border-border/50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lavender">
            Certifications
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
            Credentials & training
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Verified certificates and technical training credentials.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <SpotlightCard key={cert.id} delay={idx * 0.08} className="p-6">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-border bg-secondary/70">
                      <Award className="h-5 w-5 text-lavender" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-secondary/60 px-3 py-1 text-xs font-medium text-secondary-foreground">
                      <ShieldCheck className="h-3.5 w-3.5 text-lavender" />
                      {cert.platform}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-foreground">{cert.title}</h3>
                  {cert.credentialId && (
                    <p className="mt-1.5 break-all font-mono text-xs text-muted-foreground">
                      Credential ID: {cert.credentialId}
                    </p>
                  )}
                </div>

                <div className="mt-6 border-t border-border/60 pt-4">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-foreground transition-colors hover:text-lavender"
                  >
                    Verify Credential
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
