import React from 'react';
import { cn } from '../../utils';
import { TOPICS } from '../../constants';

interface CertificationFilterProps {
  activeTopic: string;
  setActiveTopic: (topic: string) => void;
  activePlatform: string;
  setActivePlatform: (platform: string) => void;
  activeYear: string;
  setActiveYear: (year: string) => void;
  platforms: string[];
  years: string[];
}

export const CertificationFilter: React.FC<CertificationFilterProps> = ({
  activeTopic,
  setActiveTopic,
  activePlatform,
  setActivePlatform,
  activeYear,
  setActiveYear,
  platforms,
  years
}) => {
  return (
    <div className="space-y-6 mb-12">
      {/* Topics */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveTopic('all')}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium transition-all border",
            activeTopic === 'all'
              ? "bg-electric-blue text-white border-electric-blue shadow-lg shadow-electric-blue/20"
              : "bg-bg-secondary text-text-secondary border-border-primary hover:border-electric-blue/50"
          )}
        >
          All Topics
        </button>
        {TOPICS.map((topic) => (
          <button
            key={topic.id}
            onClick={() => setActiveTopic(topic.id)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-all border",
              activeTopic === topic.id
                ? "bg-electric-blue text-white border-electric-blue shadow-lg shadow-electric-blue/20"
                : "bg-bg-secondary text-text-secondary border-border-primary hover:border-electric-blue/50"
            )}
          >
            {topic.id}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-6">
        {/* Platforms */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-text-muted uppercase tracking-widest ml-1">Platform</span>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActivePlatform('all')}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all border",
                activePlatform === 'all'
                  ? "bg-bg-tertiary text-electric-blue border-electric-blue/50"
                  : "bg-bg-secondary text-text-muted border-border-primary hover:border-electric-blue/30"
              )}
            >
              All
            </button>
            {platforms.map((platform) => (
              <button
                key={platform}
                onClick={() => setActivePlatform(platform)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-bold transition-all border",
                  activePlatform === platform
                    ? "bg-bg-tertiary text-electric-blue border-electric-blue/50"
                    : "bg-bg-secondary text-text-muted border-border-primary hover:border-electric-blue/30"
                )}
              >
                {platform}
              </button>
            ))}
          </div>
        </div>

        {/* Years */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-text-muted uppercase tracking-widest ml-1">Year</span>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveYear('all')}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all border",
                activeYear === 'all'
                  ? "bg-bg-tertiary text-electric-blue border-electric-blue/50"
                  : "bg-bg-secondary text-text-muted border-border-primary hover:border-electric-blue/30"
              )}
            >
              All
            </button>
            {years.map((year) => (
              <button
                key={year}
                onClick={() => setActiveYear(year)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-bold transition-all border",
                  activeYear === year
                    ? "bg-bg-tertiary text-electric-blue border-electric-blue/50"
                    : "bg-bg-secondary text-text-muted border-border-primary hover:border-electric-blue/30"
                )}
              >
                {year}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
