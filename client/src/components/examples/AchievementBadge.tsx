import { AchievementBadge } from '../AchievementBadge';

export default function AchievementBadgeExample() {
  return (
    <div className="flex gap-4">
      <AchievementBadge type="saver" title="First Save" earned={true} />
      <AchievementBadge type="learner" title="Quiz Master" earned={true} />
      <AchievementBadge type="investor" title="Investor" earned={false} />
      <AchievementBadge type="social" title="Mentor" earned={false} />
    </div>
  );
}
