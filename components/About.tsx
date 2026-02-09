
import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from './SectionTitle';
import { Database, Code, ShieldCheck, Trophy } from 'lucide-react';
import Photo from './Photo.jpeg'

const stats = [
  { icon: Database, label: 'Projects Done', value: '10+' },
  { icon: Code, label: 'LeetCode Solved', value: '500+' },
  { icon: Trophy, label: 'Certs Earned', value: '5+' },
  { icon: ShieldCheck, label: 'GPA Score', value: '8.27' },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-100 dark:bg-slate-900/50">
      <div className="container mx-auto px-4">
        <SectionTitle title="About Me" subtitle="Turning data into narratives and code into solutions." />
        
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-6">A bit about my journey</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              I am an Electronics and Computer Engineering student at VIT with a deep fascination for the world of Data. 
              My background in both hardware and software allows me to approach problems with a unique, full-stack perspective.
            </p>
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              I specialize in extracting meaningful insights from complex datasets and building the pipelines that make it possible. 
              Whether it's optimizing a SQL query or training an ML model, I strive for precision and efficiency.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
                >
                  <stat.icon className="text-primary-500 mb-3" size={24} />
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-500 font-medium uppercase tracking-wider">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img src={Photo} alt="Profile" className="w-full h-full object-cover" />
            </div>
            {/* Overlay floating info */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -left-6 p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-primary-500/20"
            >
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse" />
                <span className="font-bold">Active in AI Research</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
