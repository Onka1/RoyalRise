import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface ProgressCardProps {
  goal: number;
  achieved: number;
  currency?: string;
}

export function ProgressCard({ goal, achieved, currency = 'R' }: ProgressCardProps) {
  const percentage = (achieved / goal) * 100;

  return (
    <Card className="p-6">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Goal: {currency}{goal.toLocaleString()}
          </span>
          <span className="text-sm font-medium text-accent">
            {currency}{achieved.toLocaleString()} achieved
          </span>
        </div>
        <Progress value={percentage} className="h-3" data-testid="progress-savings" />
      </div>
    </Card>
  );
}
