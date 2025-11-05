import { Award, TrendingUp, BookOpen, Users } from 'lucide-react';

interface AchievementBadgeProps {
  type: 'saver' | 'learner' | 'social' | 'investor';
  title: string;
  earned?: boolean;
}

const badgeIcons = {
  saver: Award,
  learner: BookOpen,
  social: Users,
  investor: TrendingUp,
};

export function AchievementBadge({ type, title, earned = false }: AchievementBadgeProps) {
  const Icon = badgeIcons[type];

  return (
    <div className="flex flex-col items-center gap-2" data-testid={`badge-${type}`}>
      <div
        className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
          earned
            ? 'bg-accent text-accent-foreground'
            : 'bg-muted text-muted-foreground opacity-40'
        }`}
      >
        <Icon className="w-8 h-8" />
      </div>
      <span className={`text-xs text-center ${earned ? 'text-foreground' : 'text-muted-foreground'}`}>
        {title}
      </span>
    </div>
  );
}
