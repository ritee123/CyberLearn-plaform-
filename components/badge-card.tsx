'use client';

interface BadgeCardProps {
  name: string;
  icon: string;
  earned: boolean;
}

export function BadgeCard({ name, icon, earned }: BadgeCardProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center p-4 rounded-lg border ${
        earned
          ? 'bg-card border-primary/50'
          : 'bg-muted/30 border-muted opacity-60'
      }`}
    >
      <span className={`text-3xl ${earned ? '' : 'opacity-50'}`}>{icon}</span>
      <p className="text-xs text-center mt-2 font-medium">{name}</p>
    </div>
  );
}
