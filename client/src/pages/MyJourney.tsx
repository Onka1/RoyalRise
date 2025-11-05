import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { AchievementBadge } from '@/components/AchievementBadge';
import { BookOpen, TrendingUp, Award } from 'lucide-react';

export default function MyJourney() {
  const stats = {
    lessonsCompleted: 2,
    totalLessons: 6,
    savingsProgress: 31,
    badges: 2
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-primary p-6">
        <h1 className="font-serif font-bold text-3xl text-primary-foreground">
          My Journey
        </h1>
        <p className="text-primary-foreground/80 mt-2">
          Your progress and achievements
        </p>
      </div>

      <div className="p-6 space-y-6">
        <Card className="p-6">
          <h2 className="font-serif font-bold text-xl mb-4">Overview</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-2">
                <BookOpen className="w-6 h-6 text-accent" />
              </div>
              <div className="text-2xl font-bold text-accent">{stats.lessonsCompleted}</div>
              <div className="text-xs text-muted-foreground">Lessons</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-2">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <div className="text-2xl font-bold text-accent">{stats.savingsProgress}%</div>
              <div className="text-xs text-muted-foreground">Savings</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-2">
                <Award className="w-6 h-6 text-accent" />
              </div>
              <div className="text-2xl font-bold text-accent">{stats.badges}</div>
              <div className="text-xs text-muted-foreground">Badges</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-3">Learning Progress</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Completed</span>
              <span className="font-medium">{stats.lessonsCompleted}/{stats.totalLessons} lessons</span>
            </div>
            <Progress
              value={(stats.lessonsCompleted / stats.totalLessons) * 100}
              className="h-2"
            />
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4">Earned Badges</h3>
          <div className="grid grid-cols-4 gap-4">
            <AchievementBadge type="saver" title="First Save" earned={true} />
            <AchievementBadge type="learner" title="Quiz Master" earned={true} />
            <AchievementBadge type="investor" title="Investor" earned={false} />
            <AchievementBadge type="social" title="Mentor" earned={false} />
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-3">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3" data-testid="activity-item-1">
              <div className="w-2 h-2 rounded-full bg-accent mt-2" />
              <div className="flex-1">
                <p className="text-sm">Completed "Creating a Budget" lesson</p>
                <p className="text-xs text-muted-foreground">2 days ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3" data-testid="activity-item-2">
              <div className="w-2 h-2 rounded-full bg-accent mt-2" />
              <div className="flex-1">
                <p className="text-sm">Added R500 to savings</p>
                <p className="text-xs text-muted-foreground">5 days ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3" data-testid="activity-item-3">
              <div className="w-2 h-2 rounded-full bg-accent mt-2" />
              <div className="flex-1">
                <p className="text-sm">Earned "First Save" badge</p>
                <p className="text-xs text-muted-foreground">1 week ago</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
