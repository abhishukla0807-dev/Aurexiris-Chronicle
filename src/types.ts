
export type Topic = 'DSA' | 'Java' | 'AI/ML' | 'OS' | 'Databases' | 'Networking' | 'Tools' | 'Cloud' | 'Other';

export interface Post {
  id: string;
  title: string;
  slug: string;
  date: string;
  topic: Topic;
  tags: string[];
  excerpt: string;
  content: string;
  readTime: string;
  views: number;
  likes: number;
  thumbnail?: string;
}

export interface TopicInfo {
  id: Topic;
  name: string;
  icon: string;
  description: string;
  color: string;
}

export interface UserStats {
  totalPosts: number;
  daysActive: number;
  currentStreak: number;
  longestStreak: number;
  topicDistribution: { name: string; value: number }[];
  activityData: { date: string; count: number }[];
}
