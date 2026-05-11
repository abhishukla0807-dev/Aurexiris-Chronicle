import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ExternalLink, Award, Calendar, Hash, Star, Trash2, Edit2 } from 'lucide-react';
import { Certification } from '../../content/certifications';
import { cn } from '../../utils';
import { TOPICS } from '../../constants';
import { useAuth } from '../../context/AuthContext';

interface CertificationCardProps {
  certification: Certification;
  onView: (cert: Certification) => void;
  onDelete?: (id: string) => void;
}

export const CertificationCard: React.FC<CertificationCardProps> = ({ certification, onView, onDelete }) => {
  const topicInfo = TOPICS.find(t => t.id === certification.topic);
  const { isAdmin } = useAuth();
  const [isDeleting, setIsDeleting] = React.useState(false);

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this certification?')) return;

    setIsDeleting(true);
    try {
      const token = localStorage.getItem('admin_passkey');
      const response = await fetch(`/api/certifications/${certification.id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        onDelete?.(certification.id);
      } else {
        const error = await response.json();
        alert(`Failed to delete certification: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete certification');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ 
        type: "spring",
        stiffness: 100,
        damping: 20
      }}
      whileHover={{ y: -5, scale: 1.01 }}
      className="group relative bg-bg-secondary/50 border border-border-primary rounded-2xl overflow-hidden hover:border-electric-blue/50 transition-all duration-500 hover:shadow-2xl hover:shadow-electric-blue/10"
    >
      {/* Validity Badge & Delete Button */}
      <div className="absolute top-3 right-3 z-20 flex flex-col items-end gap-2 text-right">
        <div className="flex items-center gap-2">
          {isAdmin && (
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="p-1.5 bg-bg-primary/80 backdrop-blur-md text-text-muted hover:text-red-500 rounded-full border border-border-primary transition-colors shadow-sm"
              title="Delete Certification"
            >
              <Trash2 className={cn("w-3.5 h-3.5", isDeleting && "animate-pulse")} />
            </button>
          )}
          <span className={cn(
            "text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full backdrop-blur-md border shadow-sm",
            certification.expiryDate === 'Lifetime' 
              ? "bg-neon-green/10 text-neon-green border-neon-green/20" 
              : "bg-orange-500/10 text-orange-500 border-orange-500/20"
          )}>
            {certification.expiryDate === 'Lifetime' ? 'Lifetime' : `Expires: ${certification.expiryDate}`}
          </span>
        </div>
        {certification.featured && (
          <span className="bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 p-1.5 rounded-full backdrop-blur-md shadow-sm">
            <Star className="w-3 h-3 fill-yellow-500" />
          </span>
        )}
      </div>

      {/* Thumbnail */}
      <div 
        className="relative aspect-video overflow-hidden cursor-pointer group/img"
        onClick={() => onView(certification)}
      >
        <img 
          src={certification.certificateImage} 
          alt={certification.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
          <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full text-sm font-medium">
            View Certificate
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex flex-col gap-2">
            <span className={cn(
              "text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-bg-tertiary w-fit",
              topicInfo?.color || "text-text-muted"
            )}>
              {certification.topic}
            </span>
            <h3 className="text-lg font-bold text-text-primary group-hover:text-electric-blue transition-colors line-clamp-2">
              {certification.title}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-4">
          {certification.platformLogo ? (
            <img src={certification.platformLogo} alt={certification.platform} className="w-5 h-5 object-contain" />
          ) : (
            <Award className="w-5 h-5 text-electric-blue" />
          )}
          <span className="text-sm font-medium text-text-secondary">{certification.platform}</span>
        </div>

        <div className="space-y-2 mb-6">
          <div className="flex items-center text-xs text-text-muted">
            <Calendar className="w-3.5 h-3.5 mr-2" />
            <span>Issued: {certification.issueDate}</span>
          </div>
          {certification.credentialId && (
            <div className="flex items-center text-xs text-text-muted font-mono">
              <Hash className="w-3.5 h-3.5 mr-2" />
              <span>{certification.credentialId}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onView(certification)}
            className="flex-1 bg-bg-tertiary hover:bg-bg-primary text-text-primary border border-border-primary px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2"
          >
            View Certificate
          </button>
          <a
            href={certification.courseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-bg-tertiary hover:bg-bg-primary text-text-primary border border-border-primary rounded-xl transition-all"
            title="Course Link"
          >
            <ExternalLink className="w-5 h-5" />
          </a>
          {isAdmin && (
            <Link
              to={`/certifications/add?id=${certification.id}`}
              className="p-2 bg-bg-tertiary hover:bg-bg-primary text-text-primary border border-border-primary rounded-xl transition-all hover:text-electric-blue"
              title="Edit Certification"
            >
              <Edit2 className="w-5 h-5" />
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
};
