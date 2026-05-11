import React from 'react';
import { motion } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Loader2 } from 'lucide-react';
import { PostCard } from '../components/PostCard';
import { TOPICS } from '../constants';
import { cn } from '../utils';
import { Post } from '../types';

export const Blog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [posts, setPosts] = React.useState<Post[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const activeTopic = searchParams.get('topic') || 'All';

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

  const filteredPosts = posts.filter(post => {
    const matchesTopic = activeTopic === 'All' || post.topic === activeTopic;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTopic && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-text-primary mb-4">Learning Feed</h1>
          <p className="text-text-secondary">Browse through all my daily learning logs and experiences.</p>
        </div>
        
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-5 h-5" />
          <input
            type="text"
            placeholder="Search posts, tags, topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-bg-secondary border border-border-primary rounded-xl py-3 pl-12 pr-4 text-text-primary focus:outline-none focus:border-electric-blue transition-colors"
          />
        </div>
      </div>

      {/* Topic Filter Bar */}
      <div className="flex items-center space-x-4 mb-10 overflow-x-auto pb-4 no-scrollbar">
        <div className="flex items-center text-text-muted mr-2">
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">Filter:</span>
        </div>
        <button
          onClick={() => setSearchParams({})}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
            activeTopic === 'All' 
              ? "bg-electric-blue text-white" 
              : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary hover:text-text-primary border border-border-primary"
          )}
        >
          All Posts
        </button>
        {TOPICS.map(topic => (
          <button
            key={topic.id}
            onClick={() => setSearchParams({ topic: topic.id })}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border",
              activeTopic === topic.id 
                ? "bg-bg-tertiary border-electric-blue text-electric-blue" 
                : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary hover:text-text-primary border-border-primary"
            )}
          >
            {topic.id}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-12 h-12 text-electric-blue animate-spin mb-4" />
          <p className="text-text-muted">Loading your logs...</p>
        </div>
      ) : filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, i) => (
            <PostCard 
              key={post.id} 
              post={post} 
              index={i} 
              onDelete={(id) => setPosts(prev => prev.filter(p => p.id !== id))}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-text-primary mb-2">No posts found</h3>
          <p className="text-text-secondary">Try adjusting your search or filters.</p>
          <button 
            onClick={() => {setSearchQuery(''); setSearchParams({});}}
            className="mt-6 text-electric-blue hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};
