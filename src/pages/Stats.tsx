import React from 'react';
import { motion } from 'motion/react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { Trophy, Flame, BookOpen, Calendar, Loader2 } from 'lucide-react';
import { TOPICS } from '../constants';
import { cn } from '../utils';
import { Post } from '../types';
import { api } from '../api';

export const Stats = () => {
  const [posts, setPosts] = React.useState<Post[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const fetchPosts = async () => {
      try {
        setError(null);
        const data = await api.get('/api/posts');
        setPosts(data);
      } catch (error) {
        console.error('Failed to fetch posts:', error);
        setError('Failed to load stats. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const topicDistribution = TOPICS.map(topic => ({
    name: topic.id,
    value: posts.filter(p => p.topic === topic.id).length
  })).filter(t => t.value > 0);

  const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899'];

  const activityData = [
    { date: 'Mon', count: 0 },
    { date: 'Tue', count: 0 },
    { date: 'Wed', count: 0 },
    { date: 'Thu', count: 0 },
    { date: 'Fri', count: 0 },
    { date: 'Sat', count: 0 },
    { date: 'Sun', count: 0 },
  ];

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-40">
        <Loader2 className="w-12 h-12 text-electric-blue animate-spin mb-4" />
        <p className="text-slate-400">Calculating your stats...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-40">
        <div className="text-6xl mb-4">⚠️</div>
        <h3 className="text-xl font-bold text-text-primary mb-2">Something went wrong</h3>
        <p className="text-text-secondary mb-6">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="text-electric-blue hover:underline"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <header>
        <h1 className="text-4xl font-bold text-text-primary mb-4">Learning Dashboard</h1>
        <p className="text-text-secondary">Tracking my progress and consistency across all domains.</p>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Posts', value: posts.length, icon: BookOpen, color: 'text-blue-400' },
          { label: 'Current Streak', value: '0 Days', icon: Flame, color: 'text-orange-400' },
          { label: 'Longest Streak', value: '0 Days', icon: Trophy, color: 'text-yellow-400' },
          { label: 'Total Likes', value: posts.reduce((acc, p) => acc + (p.likes || 0), 0), icon: Calendar, color: 'text-green-400' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-bg-secondary border border-border-primary p-6 rounded-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={stat.color} />
              <span className="text-xs text-text-muted font-bold uppercase tracking-wider">Overview</span>
            </div>
            <h3 className="text-3xl font-bold text-text-primary mb-1">{stat.value}</h3>
            <p className="text-sm text-text-secondary">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Topic Distribution */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-bg-secondary border border-border-primary p-8 rounded-3xl"
        >
          <h3 className="text-xl font-bold text-text-primary mb-8">Topic Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={topicDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  isAnimationActive={true}
                  animationBegin={200}
                  animationDuration={800}
                  animationEasing="ease-out"
                >
                  {topicDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {topicDistribution.map((topic, i) => (
              <div key={topic.name} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="text-xs text-text-muted">{topic.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Weekly Activity */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-bg-secondary border border-border-primary p-8 rounded-3xl"
        >
          <h3 className="text-xl font-bold text-text-primary mb-8">Weekly Activity</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-primary)" vertical={false} />
                <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Area
                  type="monotone"
                  dataKey="count"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorCount)"
                  strokeWidth={3}
                  isAnimationActive={true}
                  animationBegin={200}
                  animationDuration={1000}
                  animationEasing="ease-in-out"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Contribution Heatmap Placeholder */}
      <section className="bg-bg-secondary border border-border-primary p-8 rounded-3xl">
        <h3 className="text-xl font-bold text-text-primary mb-8">Contribution Graph</h3>
        <div className="flex flex-wrap gap-1.5">
          {[...Array(365)].map((_, i) => {
            const level: number = 0;
            return (
              <div
                key={i}
                className={cn(
                  "w-3 h-3 rounded-sm transition-colors",
                  level === 0 && "bg-bg-tertiary",
                  level === 1 && "bg-green-900/40",
                  level === 2 && "bg-green-700/60",
                  level === 3 && "bg-green-500",
                )}
                title={`Level ${level}`}
              />
            );
          })}
        </div>
        <div className="mt-6 flex items-center justify-end space-x-2 text-xs text-text-muted">
          <span>Less</span>
          <div className="w-3 h-3 rounded-sm bg-bg-tertiary" />
          <div className="w-3 h-3 rounded-sm bg-green-900/40" />
          <div className="w-3 h-3 rounded-sm bg-green-700/60" />
          <div className="w-3 h-3 rounded-sm bg-green-500" />
          <span>More</span>
        </div>
      </section>
    </div>
  );
};