'use client';

import { ProgressBar } from './progress-bar';

interface CourseCardProps {
  title: string;
  description: string;
  progress: number;
  modules: number;
  difficulty: string;
  color: string;
  icon: string;
  onClick?: () => void;
}

export function CourseCard({
  title,
  description,
  progress,
  modules,
  difficulty,
  color,
  icon,
  onClick,
}: CourseCardProps) {
  const difficultyColors = {
    Beginner: '#10b981',
    Intermediate: '#f59e0b',
    Advanced: '#ef4444',
  };

  return (
    <div
      onClick={onClick}
      className="bg-card rounded-lg p-4 border border-border hover:border-primary transition-all cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-xl group-hover:scale-110 transition-transform">{icon}</span>
        <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground font-medium">
          {modules}
        </span>
      </div>
      <h3 className="text-sm font-semibold mb-2 line-clamp-1">{title}</h3>
      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{description}</p>

      <div className="space-y-3">
        <ProgressBar value={progress} color={color} />
        <div className="flex items-center justify-between">
          <span
            className="text-xs px-2 py-1 rounded-full font-medium"
            style={{
              backgroundColor: `${difficultyColors[difficulty as keyof typeof difficultyColors]}20`,
              color: difficultyColors[difficulty as keyof typeof difficultyColors],
            }}
          >
            {difficulty}
          </span>
          <span className="text-xs text-muted-foreground">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
