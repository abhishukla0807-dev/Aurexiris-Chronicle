import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Code2, Coffee, Brain, Cpu, Database, Network, Wrench, ArrowRight, Loader2, Cloud, Award } from 'lucide-react';
import { TOPICS } from '../constants';
import { cn } from '../utils';
import { Post } from '../types';

const iconMap: Record<string, any> = {
  Code2, Coffee, Brain, Cpu, Database, Network, Wrench, Cloud, Award
};

export const Topics = () => {
  const [posts, setPosts] = React.useState<Post[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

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

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <header className="mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">Knowledge Domains</h1>
        <p className="text-text-secondary">Explore my learning logs categorized by core computer science and development topics.</p>
      </header>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-12 h-12 text-electric-blue animate-spin mb-4" />
          <p className="text-text-muted">Loading topics...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TOPICS.map((topic, i) => {
            const Icon = iconMap[topic.icon];
            const postCount = posts.filter(p => p.topic === topic.id).length;
            
            return (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={`/blog?topic=${topic.id}`}
                  className="block group bg-bg-secondary border border-border-primary rounded-3xl p-8 hover:border-electric-blue/50 transition-all hover:shadow-2xl hover:shadow-electric-blue/5"
                >
                  <div className="flex items-start justify-between mb-8">
                    <div className={cn("p-4 rounded-2xl bg-bg-primary border border-border-primary group-hover:scale-110 transition-transform", topic.color)}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <span className="text-sm font-mono text-text-muted bg-bg-primary px-3 py-1 rounded-full border border-border-primary">
                      {postCount} Posts
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-text-primary mb-3 group-hover:text-electric-blue transition-colors">
                    {topic.name}
                  </h3>
                  <p className="text-text-secondary mb-8 leading-relaxed">
                    {topic.description}
                  </p>

                  <div className="flex items-center text-electric-blue font-bold text-sm group/link">
                    Explore Topic
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-2 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};
