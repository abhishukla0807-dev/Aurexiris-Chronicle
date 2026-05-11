import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Loader2 } from 'lucide-react';
import { ProjectGrid } from '../components/projects/ProjectGrid';
import { ProjectFilter } from '../components/projects/ProjectFilter';
import { motion } from 'motion/react';
import { Project } from '../content/projects';
import { useAuth } from '../context/AuthContext';

export const Projects = () => {
  const { isAdmin } = useAuth();
  const [projects, setProjects] = React.useState<Project[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [activeTopic, setActiveTopic] = React.useState('All');
  const [activeStatus, setActiveStatus] = React.useState('All');

  React.useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/projects');
        const data = await response.json();
        setProjects(data);
      } catch (error) {
        console.error('Failed to fetch projects:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(project => {
    const matchesTopic = activeTopic === 'All' || project.topic === activeTopic;
    const matchesStatus = activeStatus === 'All' || project.status === activeStatus;
    return matchesTopic && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-text-primary mb-4"
          >
            Projects
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-text-secondary text-lg max-w-2xl"
          >
            Things I've built while learning in public. Each project represents a milestone in my engineering journey.
          </motion.p>
        </div>
        {isAdmin && (
          <Link
            to="/projects/add"
            className="flex items-center space-x-2 bg-electric-blue hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-electric-blue/20 shrink-0"
          >
            <Plus className="w-5 h-5" />
            <span>Add Project</span>
          </Link>
        )}
      </header>

      <ProjectFilter 
        activeTopic={activeTopic} 
        setActiveTopic={setActiveTopic}
        activeStatus={activeStatus}
        setActiveStatus={setActiveStatus}
      />

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-10 h-10 text-electric-blue animate-spin mb-4" />
          <p className="text-text-muted">Loading projects...</p>
        </div>
      ) : (
        <ProjectGrid 
          projects={filteredProjects} 
          onDelete={(id) => setProjects(prev => prev.filter(p => p.id !== id))}
        />
      )}
    </div>
  );
};
