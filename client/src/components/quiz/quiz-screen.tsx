import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { quizQuestions } from '@/lib/quiz-data';
import { QuizState } from '@/lib/quiz-types';

interface QuizScreenProps {
  quizState: QuizState;
  onQuizStateChange: (state: QuizState) => void;
  onQuizComplete: (finalState: QuizState) => void;
}

export default function QuizScreen({ 
  quizState, 
  onQuizStateChange, 
  onQuizComplete 
}: QuizScreenProps) {
  const currentQuestion = quizQuestions[quizState.currentQuestion];
  const progress = ((quizState.currentQuestion + 1) / quizQuestions.length) * 100;

  // Safety check to prevent crashes
  if (!currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading question...</p>
      </div>
    );
  }

  const handleAnswerSelect = (answerIndex: number) => {
    const selectedAnswer = currentQuestion.answers[answerIndex];
    
    // Update scores
    const newScores = { ...quizState.scores };
    Object.entries(selectedAnswer.points).forEach(([category, points]) => {
      newScores[category as keyof typeof newScores] += points;
    });

    // Update quiz state
    const newAnswers = [...quizState.answers, answerIndex];
    const newQuestionIndex = quizState.currentQuestion + 1;
    
    const newState: QuizState = {
      currentQuestion: newQuestionIndex,
      answers: newAnswers,
      scores: newScores,
      isComplete: newQuestionIndex >= quizQuestions.length
    };

    onQuizStateChange(newState);

    // Add small delay for visual feedback then proceed
    setTimeout(() => {
      if (newQuestionIndex >= quizQuestions.length) {
        onQuizComplete(newState);
      }
    }, 300);
  };


  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-muted-foreground">
              Question {quizState.currentQuestion + 1} of {quizQuestions.length}
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <Progress value={progress} className="progress-fill" />
        </div>

        {/* Time of Day Indicator */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center px-4 py-2 bg-accent rounded-full">
            <span className="text-2xl mr-2">{currentQuestion.timeEmoji}</span>
            <span className="font-medium text-accent-foreground">{currentQuestion.timeLabel}</span>
          </div>
        </div>

        {/* Question Card */}
        <div className="animate-fade-in">
          <Card className="shadow-lg mb-8">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                {/* Question illustration */}
                <div className="w-48 h-48 mx-auto mb-6 rounded-xl overflow-hidden shadow-lg animate-bounce-gentle">
                  <img 
                    src={currentQuestion.image} 
                    alt={`Illustration for: ${currentQuestion.question}`}
                    className="w-full h-full object-cover"
                    data-testid={`image-question-${quizState.currentQuestion + 1}`}
                  />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  {currentQuestion.question}
                </h2>
              </div>

              {/* Answer Options */}
              <div className="space-y-4">
                {currentQuestion.answers.map((answer, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="question-card w-full p-6 h-auto text-left bg-accent hover:bg-accent/80 border border-border transition-all duration-200"
                    onClick={() => handleAnswerSelect(index)}
                    data-testid={`button-answer-${index}`}
                  >
                    <div className="flex items-start w-full">
                      <div className={`flex-shrink-0 w-8 h-8 ${answer.color} rounded-full flex items-center justify-center mr-4`}>
                        <i className={`${answer.icon} text-white text-sm`}></i>
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-accent-foreground">{answer.text}</p>
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
