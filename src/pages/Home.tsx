import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Code2, Coffee, Brain, Cpu, Database, Network, Wrench, ArrowRight, Loader2, Cloud, Award } from 'lucide-react';
import { PostCard } from '../components/PostCard';
import { FeaturedProjects } from '../components/projects/FeaturedProjects';
import { FeaturedCertifications } from '../components/certifications/FeaturedCertifications';
import { TOPICS } from '../constants';
import { cn } from '../utils';
import { Post } from '../types';

const iconMap: Record<string, any> = {
  Code2, Coffee, Brain, Cpu, Database, Network, Wrench, Cloud, Award
};

export const Home = () => {
  const [posts, setPosts] = React.useState<Post[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const currentTopic = "AI/ML";

  React.useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('/api/posts');
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error('Failed to fetch posts:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const featuredPosts = posts.slice(0, 3);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-electric-blue/10 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-purple/10 blur-[120px] rounded-full animate-pulse delay-700" />
        </div>

        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 bg-bg-secondary border border-border-primary px-4 py-2 rounded-full mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green"></span>
            </span>
            <span className="text-xs font-medium text-text-secondary">
              Currently Learning: <span className="text-text-primary font-bold">{currentTopic}</span>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-text-primary mb-6"
          >
            Learning in public,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-navy to-neon-purple">
              one day at a time.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-text-secondary mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Hi, I'm a developer documenting my journey through the complex world of software engineering. 
            From DSA to OS, I share everything I learn to help myself and others grow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link
              to="/blog"
              className="bg-navy hover:bg-navy/90 text-white px-8 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-navy/20"
            >
              Start Reading
            </Link>
            <Link
              to="/about"
              className="bg-bg-secondary hover:bg-bg-tertiary text-text-primary border border-border-primary px-8 py-3 rounded-xl font-semibold transition-all"
            >
              About Me
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Streak Tracker */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-bg-secondary/50 border border-border-primary rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center border border-orange-500/20">
              <span className="text-3xl">🔥</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-text-primary">0 Day Streak</h3>
              <p className="text-text-secondary">Consistency is the key to mastery.</p>
            </div>
          </div>
          <div className="flex gap-2">
            {[...Array(7)].map((_, i) => (
              <div 
                key={i} 
                className={cn(
                  "w-8 h-8 rounded-md border",
                  "bg-bg-tertiary border-border-primary"
                )}
              />
            ))}
          </div>
          <Link to="/stats" className="text-text-muted hover:text-text-primary flex items-center text-sm font-medium">
            View Stats <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </section>

      {/* Featured Projects */}
      <FeaturedProjects />

      {/* Featured Certifications */}
      <FeaturedCertifications />

      {/* Topics Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold text-text-primary">Explore Topics</h2>
          <Link to="/topics" className="text-electric-blue hover:underline text-sm font-medium">
            All Topics
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {TOPICS.map((topic, i) => {
            const Icon = iconMap[topic.icon];
            return (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/blog?topic=${topic.id}`}
                  className="flex flex-col items-center p-6 bg-bg-secondary/30 border border-border-primary rounded-2xl hover:border-electric-blue/50 hover:bg-bg-secondary/50 transition-all group"
                >
                  <Icon className={cn("w-8 h-8 mb-3 transition-transform group-hover:scale-110", topic.color)} />
                  <span className="text-xs font-bold text-center text-text-secondary group-hover:text-text-primary">
                    {topic.id}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Recent Posts */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold text-text-primary">Recent Logs</h2>
          <Link to="/blog" className="text-electric-blue hover:underline text-sm font-medium">
            View All Posts
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            [...Array(3)].map((_, i) => (
              <div key={i} className="h-64 bg-bg-secondary/50 border border-border-primary rounded-2xl animate-pulse" />
            ))
          ) : featuredPosts.length > 0 ? (
            featuredPosts.map((post, i) => (
              <PostCard 
                key={post.id} 
                post={post} 
                index={i} 
                onDelete={(id) => setPosts(prev => prev.filter(p => p.id !== id))}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-10 text-text-muted">
              No logs published yet. Click "Write" to start!
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
