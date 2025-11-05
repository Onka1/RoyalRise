import { useState } from 'react';
import { QuizModal } from '../QuizModal';
import { Button } from '@/components/ui/button';

const sampleQuestion = {
  question: "What is the recommended percentage of income to save each month?",
  options: ["5%", "10-20%", "50%", "100%"],
  correctAnswer: 1
};

export default function QuizModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setOpen(true)}>Open Quiz</Button>
      <QuizModal
        open={open}
        onClose={() => setOpen(false)}
        question={sampleQuestion}
        onComplete={(correct) => console.log('Answer was', correct ? 'correct' : 'incorrect')}
      />
    </div>
  );
}
