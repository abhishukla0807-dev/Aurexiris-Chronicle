import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Loader2 } from 'lucide-react';
import { ProjectCard } from './ProjectCard';
import { motion } from 'motion/react';
import { Project } from '../../content/projects';

export const FeaturedProjects = () => {
  const [projects, setProjects] = React.useState<Project[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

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

  const featuredProjects = projects.filter(p => p.featured).slice(0, 3);

  return (
    <section className="max-w-7xl mx-auto px-4">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="text-3xl font-bold text-text-primary mb-2">Featured Projects</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-electric-blue to-neon-purple rounded-full"></div>
        </div>
        <Link 
          to="/projects" 
          className="group flex items-center space-x-2 text-electric-blue hover:text-blue-400 font-bold text-sm transition-colors"
        >
          <span>View All Projects</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-electric-blue animate-spin" />
        </div>
      ) : featuredProjects.length > 0 ? (
        /* Grid for desktop, horizontal scroll for mobile */
        <div className="flex md:grid md:grid-cols-3 gap-8 overflow-x-auto md:overflow-visible pb-8 md:pb-0 no-scrollbar snap-x snap-mandatory">
          {featuredProjects.map((project, i) => (
            <div key={project.id} className="min-w-[85vw] md:min-w-0 snap-center">
              <ProjectCard project={project} index={i} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-text-muted border border-dashed border-border-primary rounded-3xl">
          No featured projects yet.
        </div>
      )}
    </section>
  );
};
