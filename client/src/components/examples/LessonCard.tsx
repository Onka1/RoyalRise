import { LessonCard } from '../LessonCard';

export default function LessonCardExample() {
  return (
    <div className="max-w-md space-y-3">
      <LessonCard
        title="Introduction to Saving"
        duration="5 min"
        completed={true}
        onClick={() => console.log('Lesson clicked')}
      />
      <LessonCard
        title="Understanding Interest"
        duration="6 min"
        completed={false}
        onClick={() => console.log('Lesson clicked')}
      />
    </div>
  );
}
