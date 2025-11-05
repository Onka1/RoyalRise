import { Card } from '@/components/ui/card';
import { CheckCircle2, Clock } from 'lucide-react';

interface LessonCardProps {
  title: string;
  duration: string;
  completed?: boolean;
  onClick?: () => void;
}

export function LessonCard({ title, duration, completed = false, onClick }: LessonCardProps) {
  return (
    <Card
      className="p-4 hover-elevate active-elevate-2 cursor-pointer"
      onClick={onClick}
      data-testid={`card-lesson-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-card-foreground line-clamp-1">{title}</h3>
          <div className="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{duration}</span>
          </div>
        </div>
        {completed && (
          <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" data-testid="icon-completed" />
        )}
      </div>
    </Card>
  );
}
