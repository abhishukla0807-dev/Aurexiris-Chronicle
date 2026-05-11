import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Github, ExternalLink, Trash2, Edit2 } from 'lucide-react';
import { Project } from '../../content/projects';
import { TOPICS } from '../../constants';
import { cn } from '../../utils';
import { useAuth } from '../../context/AuthContext';

interface ProjectCardProps {
  project: Project;
  index: number;
  onDelete?: (id: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onDelete }) => {
  const topicInfo = TOPICS.find(t => t.id === project.topic);
  const accentColor = topicInfo?.color.replace('text-', 'border-') || 'border-electric-blue';
  const glowColor = topicInfo?.color.replace('text-', 'shadow-') || 'shadow-electric-blue';
  const { isAdmin } = useAuth();
  const [isDeleting, setIsDeleting] = React.useState(false);

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!window.confirm('Are you sure you want to delete this project?')) return;

    setIsDeleting(true);
    try {
      const token = localStorage.getItem('admin_passkey');
      const response = await fetch(`/api/projects/${project.id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        onDelete?.(project.id);
      } else {
        const error = await response.json();
        alert(`Failed to delete project: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete project');
    } finally {
      setIsDeleting(false);
    }
  };

  const statusColors = {
    'completed': 'bg-neon-green',
    'in-progress': 'bg-yellow-400',
    'planned': 'bg-slate-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        type: "spring",
        stiffness: 100,
        damping: 20,
        delay: index * 0.1 
      }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative h-full"
    >
      {/* Glow Effect on Hover */}
      <div className={cn(
        "absolute -inset-0.5 rounded-3xl blur opacity-0 group-hover:opacity-20 transition duration-500",
        glowColor.replace('shadow-', 'bg-')
      )}></div>

      <div className={cn(
        "relative h-full bg-bg-secondary/40 backdrop-blur-xl border border-border-primary rounded-3xl p-6 flex flex-col transition-all duration-300 group-hover:border-opacity-50",
        `group-hover:${accentColor}`
      )}>
        {/* Status Badge & Delete Button */}
        <div className="absolute top-6 right-6 flex items-center space-x-2">
          {isAdmin && (
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="p-2 bg-bg-primary/50 text-text-muted hover:text-red-500 rounded-full border border-border-primary transition-colors mr-2"
              title="Delete Project"
            >
              <Trash2 className={cn("w-3.5 h-3.5", isDeleting && "animate-pulse")} />
            </button>
          )}
          <div className="flex items-center space-x-2 bg-bg-primary/50 px-3 py-1 rounded-full border border-border-primary">
            <span className={cn(
              "w-2 h-2 rounded-full",
              statusColors[project.status],
              project.status === 'in-progress' && "animate-pulse"
            )}></span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
              {project.status.replace('-', ' ')}
            </span>
          </div>
        </div>

        {/* Topic Tag */}
        <div className={cn("text-[10px] font-bold uppercase tracking-widest mb-4", topicInfo?.color)}>
          {project.topic}
        </div>

        {/* Project Name */}
        <h3 className="text-2xl font-bold text-text-primary mb-3 font-mono tracking-tight group-hover:text-electric-blue transition-colors">
          {project.name}
        </h3>

        {/* Description */}
        <p className="text-text-secondary text-sm leading-relaxed mb-6 line-clamp-2">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.techStack.map(tech => (
            <span 
              key={tech}
              className="px-2.5 py-1 bg-bg-tertiary/50 border border-border-primary rounded-md text-[10px] font-medium text-text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-xs font-bold text-text-muted hover:text-text-primary transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>View Code</span>
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-xs font-bold text-electric-blue hover:text-blue-400 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
          {isAdmin && (
            <Link
              to={`/projects/add?id=${project.id}`}
              className="p-2 bg-bg-tertiary/50 text-text-muted hover:text-electric-blue rounded-lg border border-border-primary transition-colors"
              title="Edit Project"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
};
