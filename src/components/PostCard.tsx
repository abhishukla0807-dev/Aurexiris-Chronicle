import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, Trash2 } from 'lucide-react';
import { Post } from '../types';
import { formatDate, cn } from '../utils';
import { TOPICS } from '../constants';
import { useAuth } from '../context/AuthContext';

interface PostCardProps {
  post: Post;
  index: number;
  onDelete?: (id: string) => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, index, onDelete }) => {
  const topic = TOPICS.find(t => t.id === post.topic);
  const { isAdmin } = useAuth();
  const [isDeleting, setIsDeleting] = React.useState(false);

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    setIsDeleting(true);
    try {
      const token = localStorage.getItem('admin_passkey');
      const response = await fetch(`/api/posts/${post.id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        onDelete?.(post.id);
      } else {
        const error = await response.json();
        alert(`Failed to delete post: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete post');
    } finally {
      setIsDeleting(false);
    }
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
      className="group relative bg-bg-secondary/50 border border-border-primary rounded-2xl overflow-hidden hover:border-electric-blue/50 transition-all duration-500 hover:shadow-2xl hover:shadow-electric-blue/10"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex flex-col space-y-4">
            <div className="flex items-center gap-2">
              <span className={cn(
                "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-bg-tertiary w-fit",
                topic?.color || "text-text-muted"
              )}>
                {post.topic}
              </span>
              {isAdmin && (
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="p-1 text-text-muted hover:text-red-500 transition-colors bg-bg-tertiary rounded-md border border-border-primary"
                  title="Delete Post"
                >
                  <Trash2 className={cn("w-3.5 h-3.5", isDeleting && "animate-pulse")} />
                </button>
              )}
            </div>
            <Link to={`/blog/${post.slug}`}>
              <h3 className="text-xl font-bold text-text-primary group-hover:text-electric-blue transition-colors line-clamp-2">
                {post.title}
              </h3>
            </Link>
          </div>
          
          {post.thumbnail && (
            <div className="shrink-0 ml-4">
              <div className="relative group/thumb">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-electric-blue to-neon-purple rounded-full blur opacity-0 group-hover/thumb:opacity-40 transition duration-500"></div>
                <img 
                  src={post.thumbnail} 
                  alt={post.title} 
                  className="relative w-16 h-16 rounded-full object-cover border border-border-primary group-hover/thumb:border-electric-blue transition-colors"
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center text-[10px] text-text-muted space-x-3 mb-4">
          <span className="flex items-center">
            <Calendar className="w-3 h-3 mr-1" />
            {formatDate(post.date)}
          </span>
          <span className="flex items-center">
            <Clock className="w-3 h-3 mr-1" />
            {post.readTime}
          </span>
        </div>
        
        <p className="text-text-secondary text-sm mb-6 line-clamp-3">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-[10px] text-text-muted bg-bg-tertiary px-2 py-0.5 rounded-full border border-border-primary">
                #{tag}
              </span>
            ))}
          </div>
          <Link 
            to={`/blog/${post.slug}`}
            className="text-electric-blue text-sm font-medium flex items-center group/link"
          >
            Read More
            <ArrowRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
