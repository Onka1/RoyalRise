import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

interface QuizModalProps {
  open: boolean;
  onClose: () => void;
  question: QuizQuestion;
  onComplete?: (correct: boolean) => void;
}

export function QuizModal({ open, onClose, question, onComplete }: QuizModalProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    
    setSubmitted(true);
    const correct = selectedAnswer === question.correctAnswer;
    setTimeout(() => {
      onComplete?.(correct);
      onClose();
      setSelectedAnswer(null);
      setSubmitted(false);
    }, 1500);
  };

  const isCorrect = submitted && selectedAnswer === question.correctAnswer;
  const isIncorrect = submitted && selectedAnswer !== question.correctAnswer;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Quick Quiz</DialogTitle>
          <DialogDescription>Test your knowledge!</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <p className="font-medium text-lg">{question.question}</p>

          <div className="space-y-2">
            {question.options.map((option, index) => (
              <Card
                key={index}
                className={`p-4 cursor-pointer transition-all ${
                  selectedAnswer === index
                    ? submitted
                      ? index === question.correctAnswer
                        ? 'border-green-500 bg-green-50 dark:bg-green-950'
                        : 'border-destructive bg-destructive/10'
                      : 'border-accent bg-accent/10'
                    : 'hover-elevate active-elevate-2'
                }`}
                onClick={() => !submitted && setSelectedAnswer(index)}
                data-testid={`option-${index}`}
              >
                <p className="text-sm">{option}</p>
              </Card>
            ))}
          </div>

          {!submitted && (
            <Button
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className="w-full bg-accent text-accent-foreground"
              data-testid="button-submit-quiz"
            >
              Submit Answer
            </Button>
          )}

          {submitted && (
            <div className={`text-center font-medium ${isCorrect ? 'text-green-600 dark:text-green-400' : 'text-destructive'}`}>
              {isCorrect ? '✓ Correct! Well done!' : '✗ Not quite right. Keep learning!'}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
