import { MentorCard } from '../MentorCard';

export default function MentorCardExample() {
  return (
    <div className="max-w-sm">
      <MentorCard
        name="Amara Okafor"
        expertise={['Investing', 'Retirement']}
        onRequestMentorship={() => console.log('Mentorship requested')}
      />
    </div>
  );
}
