import React from 'react';
import { Project } from '../../content/projects';
import { ProjectCard } from './ProjectCard';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectGridProps {
  projects: Project[];
  onDelete?: (id: string) => void;
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({ projects, onDelete }) => {
  if (projects.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-20"
      >
        <div className="text-6xl mb-4">📂</div>
        <h3 className="text-xl font-bold text-white mb-2">No projects here yet</h3>
        <p className="text-slate-400">Try adjusting your filters or check back later.</p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <AnimatePresence mode="popLayout">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} onDelete={onDelete} />
        ))}
      </AnimatePresence>
    </div>
  );
};
