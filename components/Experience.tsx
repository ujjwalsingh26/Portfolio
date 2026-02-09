
import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from './SectionTitle';
import { EXPERIENCES, EDUCATIONS } from '../constants';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-slate-100 dark:bg-slate-900/50">
      <div className="container mx-auto px-4">
        <SectionTitle title="Career Journey" subtitle="My professional experience and academic background." />

        <div className="max-w-4xl mx-auto space-y-16">
          {/* Work Experience */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-lg">
                <Briefcase size={24} />
              </div>
              <h3 className="text-2xl font-bold">Work Experience</h3>
            </div>
            
            <div className="space-y-8 relative before:absolute before:left-4 before:top-2 before:bottom-0 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
              {EXPERIENCES.map((exp, idx) => (
                <motion.div
                  key={exp.role + exp.company}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="pl-12 relative"
                >
                  <div className="absolute left-0 top-2 w-8 h-8 rounded-full bg-white dark:bg-slate-800 border-2 border-primary-500 z-10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary-500" />
                  </div>
                  
                  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-all group">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                      <h4 className="text-xl font-bold group-hover:text-primary-500 transition-colors">{exp.role}</h4>
                      <span className="text-sm font-medium px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300">
                        {exp.period}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-4 font-medium">
                      <span className="flex items-center gap-1"><Briefcase size={14} /> {exp.company}</span>
                      <span className="flex items-center gap-1"><MapPin size={14} /> {exp.location}</span>
                    </div>
                    <ul className="space-y-2">
                      {exp.points.map((pt, i) => (
                        <li key={i} className="text-slate-600 dark:text-slate-400 text-sm flex gap-2">
                          <span className="text-primary-500 mt-1">•</span> {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-lg">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-2xl font-bold">Education</h3>
            </div>
            
            <div className="space-y-8 relative before:absolute before:left-4 before:top-2 before:bottom-0 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
              {EDUCATIONS.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="pl-12 relative"
                >
                  <div className="absolute left-0 top-2 w-8 h-8 rounded-full bg-white dark:bg-slate-800 border-2 border-primary-500 z-10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary-500" />
                  </div>
                  
                  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-all">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                      <h4 className="text-xl font-bold">{edu.degree}</h4>
                      <span className="text-sm font-medium px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300">
                        {edu.period}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-2 font-medium">
                      <span className="flex items-center gap-1"><GraduationCap size={14} /> {edu.institution}</span>
                    </div>
                    <div className="text-primary-600 dark:text-primary-400 font-bold text-sm">
                      {edu.score}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
