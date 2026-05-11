import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { Calendar, Clock, ChevronLeft, Share2, Heart, MessageSquare, Twitter, Linkedin, Link as LinkIcon, Loader2, Trash2, Edit2 } from 'lucide-react';
import { TOPICS } from '../constants';
import { formatDate, cn } from '../utils';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { Post } from '../types';
import { useAuth } from '../context/AuthContext';

export const PostDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [post, setPost] = React.useState<Post | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [liked, setLiked] = React.useState(false);
  const [likesCount, setLikesCount] = React.useState(0);
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`/api/posts/${slug}`);
        if (response.ok) {
          const data = await response.json();
          setPost(data);
          setLikesCount(data.likes);
        }
      } catch (error) {
        console.error('Failed to fetch post:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPost();
  }, [slug]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleDelete = async () => {
    if (!post) return;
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
        navigate('/blog');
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

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-40">
        <Loader2 className="w-12 h-12 text-electric-blue animate-spin mb-4" />
        <p className="text-text-muted">Loading post...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold text-text-primary mb-4">Post Not Found</h1>
        <Link to="/blog" className="text-electric-blue hover:underline">Back to Blog</Link>
      </div>
    );
  }

  const topic = TOPICS.find(t => t.id === post.topic);

  const handleLike = async () => {
    if (!liked && post) {
      try {
        await fetch(`/api/posts/${post.id}/like`, { method: 'POST' });
        setLiked(true);
        setLikesCount(prev => prev + 1);
      } catch (error) {
        console.error('Failed to like post:', error);
      }
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard!');
  };

  return (
    <div className="relative">
      {/* Reading Progress Bar */}
      <motion.div
        className="fixed top-16 left-0 right-0 h-1 bg-electric-blue z-50 origin-left"
        style={{ scaleX }}
      />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-text-muted hover:text-text-primary transition-colors group"
          >
            <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
            Back
          </button>

          {isAdmin && (
            <div className="flex items-center gap-4">
              <Link
                to={`/write?id=${post.id}`}
                className="flex items-center gap-2 px-4 py-2 bg-bg-secondary hover:bg-bg-tertiary text-text-primary border border-border-primary rounded-xl text-sm font-bold transition-all"
              >
                <Edit2 className="w-4 h-4 text-electric-blue" />
                Edit
              </Link>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex items-center gap-2 px-4 py-2 bg-bg-secondary hover:bg-bg-tertiary text-red-500 border border-border-primary rounded-xl text-sm font-bold transition-all disabled:opacity-50"
              >
                <Trash2 className={cn("w-4 h-4", isDeleting && "animate-pulse")} />
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          )}
        </div>

        <header className="mb-12">
          <div className="flex flex-col md:flex-row md:items-center gap-8 mb-8">
            {post.thumbnail && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="shrink-0"
              >
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-electric-blue to-neon-purple rounded-full blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
                  <img 
                    src={post.thumbnail} 
                    alt={post.title} 
                    className="relative w-32 h-32 rounded-full object-cover border-2 border-bg-secondary shadow-2xl"
                  />
                </div>
              </motion.div>
            )}
            <div className="flex-grow">
              <div className="flex items-center space-x-4 mb-4">
                <span className={cn(
                  "text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-bg-secondary border border-border-primary",
                  topic?.color || "text-text-muted"
                )}>
                  {post.topic}
                </span>
                <div className="flex items-center text-sm text-text-muted space-x-4">
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1.5" />
                    {formatDate(post.date)}
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1.5" />
                    {post.readTime} read
                  </span>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-text-primary leading-tight">
                {post.title}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map(tag => (
              <span key={tag} className="text-xs text-text-muted bg-bg-secondary px-3 py-1 rounded-full border border-border-primary">
                #{tag}
              </span>
            ))}
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-border-primary to-transparent" />
        </header>

        <article className="max-w-none mb-16">
          <MarkdownRenderer content={post.content} />
        </article>

        <footer className="pt-12 border-t border-border-primary">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex items-center space-x-6">
              <button
                onClick={handleLike}
                className={cn(
                  "flex items-center space-x-2 px-6 py-3 rounded-full border transition-all",
                  liked 
                    ? "bg-pink-500/10 border-pink-500/50 text-pink-500" 
                    : "bg-bg-secondary border-border-primary text-text-muted hover:border-pink-500/50 hover:text-pink-500"
                )}
              >
                <Heart className={cn("w-5 h-5", liked && "fill-current")} />
                <span className="font-bold">{likesCount}</span>
              </button>
              
              <div className="flex items-center space-x-4">
                <span className="text-sm text-text-muted font-medium">Share:</span>
                <button onClick={copyLink} className="p-2 text-text-muted hover:text-text-primary bg-bg-secondary rounded-full border border-border-primary transition-colors">
                  <LinkIcon className="w-4 h-4" />
                </button>
                <button className="p-2 text-text-muted hover:text-text-primary bg-bg-secondary rounded-full border border-border-primary transition-colors">
                  <Twitter className="w-4 h-4" />
                </button>
                <button className="p-2 text-text-muted hover:text-text-primary bg-bg-secondary rounded-full border border-border-primary transition-colors">
                  <Linkedin className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-text-muted">
              <MessageSquare className="w-5 h-5" />
              <span className="text-sm">Comments powered by Giscus</span>
            </div>
          </div>

          {/* Post Navigation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-16">
            <div className="p-6 bg-bg-secondary/30 border border-border-primary rounded-2xl">
              <span className="text-xs text-text-muted uppercase font-bold mb-2 block">Previous Post</span>
              <p className="text-text-primary font-medium">Coming soon...</p>
            </div>
            <div className="p-6 bg-bg-secondary/30 border border-border-primary rounded-2xl text-right">
              <span className="text-xs text-text-muted uppercase font-bold mb-2 block">Next Post</span>
              <p className="text-text-primary font-medium">Coming soon...</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
