import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { QuizModal } from '@/components/QuizModal';
import { AchievementBadge } from '@/components/AchievementBadge';
import { Trophy, Target } from 'lucide-react';

const quizQuestions = [
  {
    question: "What is the recommended percentage of income to save each month?",
    options: ["5%", "10-20%", "50%", "100%"],
    correctAnswer: 1
  },
  {
    question: "Which of these is considered a 'want' rather than a 'need'?",
    options: ["Rent", "Groceries", "Entertainment subscription", "Utilities"],
    correctAnswer: 2
  }
];

export default function Grow() {
  const [savingsGoal, setSavingsGoal] = useState(50000);
  const [currentSavings, setCurrentSavings] = useState(15500);
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [earnedBadges, setEarnedBadges] = useState(['saver']);

  const handleQuizComplete = (correct: boolean) => {
    console.log(`Quiz answer was ${correct ? 'correct' : 'incorrect'}`);
    if (correct && !earnedBadges.includes('learner')) {
      setEarnedBadges([...earnedBadges, 'learner']);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-primary p-6">
        <h1 className="font-serif font-bold text-3xl text-primary-foreground">
          Grow
        </h1>
        <p className="text-primary-foreground/80 mt-2">
          Track progress and take challenges
        </p>
      </div>

      <div className="p-6 space-y-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
              <Target className="w-5 h-5 text-accent-foreground" />
            </div>
            <h2 className="font-serif font-bold text-xl">Savings Challenge</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">
                Set your goal (R)
              </label>
              <Input
                type="number"
                value={savingsGoal}
                onChange={(e) => setSavingsGoal(Number(e.target.value))}
                className="text-lg font-semibold"
                data-testid="input-savings-goal"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium text-accent">
                  R{currentSavings.toLocaleString()} / R{savingsGoal.toLocaleString()}
                </span>
              </div>
              <Progress
                value={(currentSavings / savingsGoal) * 100}
                className="h-3"
              />
            </div>

            <Button
              onClick={() => setCurrentSavings(prev => Math.min(prev + 500, savingsGoal))}
              className="w-full bg-accent text-accent-foreground"
              data-testid="button-add-savings"
            >
              Add R500 to Savings
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
              <Trophy className="w-5 h-5 text-accent-foreground" />
            </div>
            <h2 className="font-serif font-bold text-xl">Quick Quiz</h2>
          </div>
          <p className="text-muted-foreground mb-4">
            Test your knowledge and earn badges!
          </p>
          <Button
            onClick={() => {
              setCurrentQuestion(0);
              setShowQuiz(true);
            }}
            variant="outline"
            className="w-full"
            data-testid="button-start-quiz"
          >
            Start Quiz
          </Button>
        </Card>

        <Card className="p-6">
          <h2 className="font-serif font-bold text-xl mb-4">Your Achievements</h2>
          <div className="grid grid-cols-4 gap-4">
            <AchievementBadge
              type="saver"
              title="First Save"
              earned={earnedBadges.includes('saver')}
            />
            <AchievementBadge
              type="learner"
              title="Quiz Master"
              earned={earnedBadges.includes('learner')}
            />
            <AchievementBadge
              type="investor"
              title="Investor"
              earned={earnedBadges.includes('investor')}
            />
            <AchievementBadge
              type="social"
              title="Mentor"
              earned={earnedBadges.includes('social')}
            />
          </div>
        </Card>
      </div>

      <QuizModal
        open={showQuiz}
        onClose={() => setShowQuiz(false)}
        question={quizQuestions[currentQuestion]}
        onComplete={handleQuizComplete}
      />
    </div>
  );
}
