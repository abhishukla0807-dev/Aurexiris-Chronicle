import React from 'react';
import { TOPICS } from '../../constants';
import { cn } from '../../utils';
import { SlidersHorizontal } from 'lucide-react';

interface ProjectFilterProps {
  activeTopic: string;
  setActiveTopic: (topic: string) => void;
  activeStatus: string;
  setActiveStatus: (status: string) => void;
}

export const ProjectFilter: React.FC<ProjectFilterProps> = ({ 
  activeTopic, 
  setActiveTopic, 
  activeStatus, 
  setActiveStatus 
}) => {
  const statuses = ['All', 'completed', 'in-progress', 'planned'];

  return (
    <div className="space-y-6 mb-12">
      {/* Topic Filter */}
      <div className="flex items-center space-x-4 overflow-x-auto pb-2 no-scrollbar">
        <div className="flex items-center text-text-muted mr-2 shrink-0">
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">Topic:</span>
        </div>
        <button
          onClick={() => setActiveTopic('All')}
          className={cn(
            "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all uppercase tracking-wider",
            activeTopic === 'All' 
              ? "bg-electric-blue text-white" 
              : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary hover:text-text-primary border border-border-primary"
          )}
        >
          All
        </button>
        {TOPICS.map(topic => (
          <button
            key={topic.id}
            onClick={() => setActiveTopic(topic.id)}
            className={cn(
              "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border uppercase tracking-wider",
              activeTopic === topic.id 
                ? "bg-bg-tertiary border-electric-blue text-electric-blue" 
                : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary hover:text-text-primary border border-border-primary"
            )}
          >
            {topic.id}
          </button>
        ))}
      </div>

      {/* Status Filter */}
      <div className="flex items-center space-x-4 overflow-x-auto pb-2 no-scrollbar">
        <div className="flex items-center text-text-muted mr-2 shrink-0">
          <span className="text-sm font-medium">Status:</span>
        </div>
        {statuses.map(status => (
          <button
            key={status}
            onClick={() => setActiveStatus(status)}
            className={cn(
              "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border uppercase tracking-wider",
              activeStatus === status 
                ? "bg-bg-tertiary border-electric-blue text-electric-blue" 
                : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary hover:text-text-primary border border-border-primary"
            )}
          >
            {status.replace('-', ' ')}
          </button>
        ))}
      </div>
    </div>
  );
};
