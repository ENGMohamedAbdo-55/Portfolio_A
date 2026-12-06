import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar, GraduationCap, Languages, Award } from 'lucide-react';
import { EXPERIENCES, EDUCATION } from '../data/portfolioData';
import { TRANSLATIONS, type Lang } from '../i18n/translations';

interface ExperienceSectionProps {
  lang: Lang;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].experience;

  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <h2 className="text-gradient-primary text-3xl font-extrabold tracking-tight sm:text-5xl">
            {t.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:start-5 before:w-[2px] before:bg-gradient-to-b before:from-indigo-500/70 before:via-purple-500/50 before:to-transparent sm:before:start-7">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative ps-12 sm:ps-16"
            >
              {/* Glowing Node */}
              <div className="absolute top-6 start-[13px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-purple-400 bg-[#030014] shadow-[0_0_16px_rgba(168,85,247,0.9)] sm:start-[21px]">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-300" />
              </div>

              <div className="glass-card glass-card-hover rounded-2xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-purple-300 uppercase tracking-wider">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{lang === 'ar' ? exp.companyAr : exp.company}</span>
                    </div>
                    <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">
                      {lang === 'ar' ? exp.roleAr : exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
                      <Calendar className="h-3.5 w-3.5 text-indigo-400" />
                      {lang === 'ar' ? exp.periodAr : exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
                      <MapPin className="h-3.5 w-3.5 text-purple-400" />
                      {lang === 'ar' ? exp.locationAr : exp.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400 shadow-[0_0_8px_#a855f7]" />
                      <span className="flex-1">
                        {lang === 'ar' ? item.textAr : item.text}
                        {item.metric && (
                          <span className="ms-2 inline-flex items-center rounded-md border border-purple-500/30 bg-purple-500/15 px-2 py-0.5 text-[11px] font-semibold text-purple-200">
                            {item.metric}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education & Languages Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="glass-card glass-card-hover mt-8 rounded-2xl p-6"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-indigo-300 uppercase">
                <GraduationCap className="h-4 w-4 text-indigo-400" />
                <span>{t.educationLabel}</span>
              </div>
              <h4 className="mt-1.5 text-lg font-bold text-white">
                {lang === 'ar' ? EDUCATION.degreeAr : EDUCATION.degree}
              </h4>
              <p className="mt-1 text-sm text-slate-300">
                {lang === 'ar' ? EDUCATION.institutionAr : EDUCATION.institution} ·{' '}
                <span className="text-slate-400">{EDUCATION.period}</span>
              </p>
              <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                <Award className="h-3.5 w-3.5" />
                <span>{lang === 'ar' ? EDUCATION.gradeAr : EDUCATION.grade}</span>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 md:col-span-4 md:border-s md:border-t-0 md:ps-6 md:pt-0">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-purple-300 uppercase">
                <Languages className="h-4 w-4 text-purple-400" />
                <span>{t.languagesLabel}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {EDUCATION.languages.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs"
                  >
                    <span className="font-semibold text-white">
                      {lang === 'ar' ? item.nameAr : item.name}
                    </span>
                    <span className="ms-1.5 text-purple-300">
                      ({lang === 'ar' ? item.levelAr : item.level})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
