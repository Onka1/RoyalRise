import { useState } from 'react';
import { LessonCard } from '@/components/LessonCard';

const lessons = [
  { id: 1, title: 'Introduction to Saving', duration: '5 min', completed: true },
  { id: 2, title: 'Creating a Budget', duration: '8 min', completed: true },
  { id: 3, title: 'Understanding Interest', duration: '6 min', completed: false },
  { id: 4, title: 'Investment Basics', duration: '10 min', completed: false },
  { id: 5, title: 'Building Credit', duration: '7 min', completed: false },
  { id: 6, title: 'Retirement Planning', duration: '12 min', completed: false },
];

export default function Learn() {
  const [completedLessons, setCompletedLessons] = useState(
    lessons.filter(l => l.completed).map(l => l.id)
  );

  const handleLessonClick = (lessonId: number) => {
    console.log(`Opening lesson ${lessonId}`);
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons([...completedLessons, lessonId]);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-primary p-6">
        <h1 className="font-serif font-bold text-3xl text-primary-foreground">
          Learn
        </h1>
        <p className="text-primary-foreground/80 mt-2">
          Build your financial knowledge
        </p>
      </div>

      <div className="p-6 space-y-6">
        <div>
          <h2 className="font-semibold text-lg mb-3">Weekly Lessons</h2>
          <div className="space-y-3">
            {lessons.map((lesson) => (
              <LessonCard
                key={lesson.id}
                title={lesson.title}
                duration={lesson.duration}
                completed={completedLessons.includes(lesson.id)}
                onClick={() => handleLessonClick(lesson.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
