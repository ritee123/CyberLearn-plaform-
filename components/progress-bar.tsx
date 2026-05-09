'use client';

interface ProgressBarProps {
  value: number;
  label?: string;
  color?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ProgressBar({ value, label, color = '#7c3aed', size = 'md' }: ProgressBarProps) {
  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
  };

  return (
    <div className="w-full">
      {label && <p className="text-sm text-muted-foreground mb-2">{label}</p>}
      <div className={`w-full bg-muted rounded-full overflow-hidden ${sizeClasses[size]}`}>
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
      <p className="text-xs text-muted-foreground mt-1">{value}%</p>
    </div>
  );
}
