
import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Github, Linkedin, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-block px-3 py-1 mb-6 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-semibold tracking-wide">
            AVAILABLE FOR OPPORTUNITIES
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Hi, I'm <br />
            <span className="text-primary-500">Ujjwal Tomar</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-slate-600 dark:text-slate-400 mb-8 font-mono">
            &gt; Full Stack Developer
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-xl leading-relaxed">
            I bridge the gap between complex data and actionable insights. 
            Passionate about building scalable data pipelines and interactive visualizations.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-10">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-full font-bold shadow-lg shadow-primary-500/30 transition-all"
            >
              View Projects <ArrowRight size={20} />
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-full font-bold border border-slate-200 dark:border-slate-700 hover:border-primary-500 transition-all"
            >
              <FileText size={20} /> Resume
            </motion.a>
          </div>

          <div className="flex items-center gap-6">
            <a href="https://github.com/ujjwalsingh26" target="_blank" className="hover:text-primary-500 transition-colors">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/ujjwal-singh-tomar20-280b6b263/" target="_blank" className="hover:text-primary-500 transition-colors">
              <Linkedin size={24} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative hidden md:block"
        >
          {/* Animated Background Blob */}
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-700" />
          
          <div className="relative z-10 p-8 rounded-3xl glass-card overflow-hidden">
             <div className="flex items-center gap-2 mb-4">
               <div className="w-3 h-3 rounded-full bg-red-500" />
               <div className="w-3 h-3 rounded-full bg-yellow-500" />
               <div className="w-3 h-3 rounded-full bg-green-500" />
             </div>
             <pre className="text-sm md:text-base font-mono leading-relaxed overflow-x-auto text-slate-400">
               <code className="block">
                <span className="text-purple-400">class</span> <span className="text-blue-400">Software Engineer</span>: <br />
                &nbsp;&nbsp;<span className="text-purple-400">def</span> <span className="text-green-400">__init__</span>(self):<br />
                &nbsp;&nbsp;&nbsp;&nbsp;self.name = <span className="text-orange-400">"Ujjwal Tomar"</span><br />
                &nbsp;&nbsp;&nbsp;&nbsp;self.skills = [<span className="text-orange-400">"SQL"</span>, <span className="text-orange-400">"C++"</span>, <span className="text-orange-400">"React"</span>]<br />
                <br />
                &nbsp;&nbsp;<span className="text-purple-400">def</span> <span className="text-green-400">solve_problem</span>(self, complex_data):<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">return</span> self.process(complex_data)<br />
                <br />
                me = DataEngineer()<br />
                me.solve_problem(world_challenges)
               </code>
             </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
