import React from 'react';

import { motion } from 'framer-motion';

import { Github, Linkedin, Twitter, Mail, ExternalLink, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { cn } from '../utils';

export const About = () => {
  const roadmap = [
    { title: 'The Beginning', date: 'Feb 2026', desc: 'Started my journey of documenting my learning logs and building this platform.', status: 'completed' },
    { title: 'DSA Mastery', date: 'Feb 2026', desc: 'Deep dive into advanced data structures and algorithm optimization techniques.', status: 'current' },
    { title: 'System Design', date: 'Mar 2026', desc: 'Learning how to architect scalable and resilient distributed systems.', status: 'upcoming' },
    { title: 'AI Integration', date: 'Apr 2026', desc: 'Exploring LLMs and integrating RAG systems into real-world applications.', status: 'upcoming' },
    { title: 'Open Source', date: 'May 2026', desc: 'Contributing to major open-source projects and giving back to the community.', status: 'upcoming' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto px-4 py-12 space-y-20"
    >
      {/* Profile Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row items-center gap-12"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-electric-blue to-neon-purple rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <img
            src="/profile.jpg"
            alt="Abhishek Shukla profile photo"
            className="relative w-48 h-48 rounded-full object-cover border-4 border-bg-secondary shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="text-center md:text-left space-y-4">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-text-primary"
          >
            I'm <span className="text-electric-blue">Abhishek Shukla</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-text-secondary leading-relaxed"
          >
            A software engineer passionate about building systems that scale and learning in public.
            I believe that the best way to master a topic is to teach it to others.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center md:justify-start gap-4 pt-4"
          >
            {[
              { icon: Github, href: "https://github.com/abhishukla0807-dev" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/abhishek-shukla-171479381?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
              { icon: Twitter, href: "https://x.com/AbhiShu74470797" },
              { icon: Mail, href: "mailto:abhishekshukla0807@gmail.com" }
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 bg-bg-secondary border border-border-primary rounded-lg text-text-muted hover:text-text-primary hover:border-electric-blue transition-colors"
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Why Learn in Public */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="bg-bg-secondary/50 border border-border-primary rounded-3xl p-8 md:p-12 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-electric-blue/5 blur-3xl rounded-full -mr-32 -mt-32"></div>
        <h2 className="text-2xl font-bold text-text-primary mb-8 relative">Why I'm Learning in Public</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
          {[
            { title: "Accountability", color: "text-electric-blue", desc: "Knowing that someone might read my logs keeps me consistent even on days when motivation is low." },
            { title: "Knowledge Retention", color: "text-neon-green", desc: "Synthesizing information into a blog post forces me to understand the nuances of what I've learned." },
            { title: "Community", color: "text-neon-purple", desc: "Connecting with other learners and experts who can provide feedback and guidance." },
            { title: "Portfolio", color: "text-orange-400", desc: "Building a living proof of my curiosity and technical growth over time." }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ x: 5 }}
              className="space-y-3"
            >
              <h3 className={cn("text-lg font-semibold", item.color)}>{item.title}</h3>
              <p className="text-text-secondary leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Roadmap */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative py-12"
      >
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-text-primary mb-4">Learning Roadmap</h2>
          <p className="text-text-secondary text-lg">My planned path towards engineering excellence.</p>
        </div>

        <div className="relative space-y-16 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-electric-blue/0 before:via-electric-blue before:to-electric-blue/0">
          {roadmap.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              {/* Dot */}
              <div className={cn(
                "flex items-center justify-center w-14 h-14 rounded-full border-4 border-bg-primary bg-bg-secondary z-10 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-all duration-500 group-hover:scale-110 shadow-2xl",
                item.status === 'completed' && "bg-neon-green border-neon-green/20 text-white shadow-neon-green/20",
                item.status === 'current' && "bg-electric-blue border-electric-blue/20 text-white animate-pulse shadow-electric-blue/40",
                item.status === 'upcoming' && "bg-bg-tertiary border-border-primary text-text-muted"
              )}>
                {item.status === 'completed' ? <CheckCircle2 className="w-7 h-7" /> : <MapPin className="w-7 h-7" />}
              </div>

              {/* Content Card */}
              <motion.div
                whileHover={{ y: -5 }}
                className="w-[calc(100%-4.5rem)] md:w-[calc(50%-4rem)] p-8 bg-bg-secondary/40 backdrop-blur-md border border-border-primary rounded-[2rem] shadow-2xl transition-all group-hover:border-electric-blue/30 group-hover:bg-bg-secondary/60"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border",
                    item.status === 'completed' && "bg-neon-green/10 text-neon-green border-neon-green/20",
                    item.status === 'current' && "bg-electric-blue/10 text-electric-blue border-electric-blue/20",
                    item.status === 'upcoming' && "bg-bg-tertiary text-text-muted border-border-primary"
                  )}>
                    {item.status}
                  </span>
                  <span className="text-xs font-mono text-text-muted flex items-center bg-bg-primary/50 px-2 py-1 rounded-md">
                    <Calendar className="w-3 h-3 mr-1.5" /> {item.date}
                  </span>
                </div>
                <h4 className="text-2xl font-bold text-text-primary mb-3 group-hover:text-electric-blue transition-colors">{item.title}</h4>
                <p className="text-text-secondary leading-relaxed text-base">{item.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
};
