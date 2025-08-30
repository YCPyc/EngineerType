import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { personalityTypes } from '@/lib/quiz-data';
import { QuizState } from '@/lib/quiz-types';

interface ResultsScreenProps {
  quizState: QuizState;
  onRestartQuiz: () => void;
  onShareResults: () => void;
  onShowTypesModal: () => void;
}

export default function ResultsScreen({ 
  quizState, 
  onRestartQuiz, 
  onShareResults, 
  onShowTypesModal 
}: ResultsScreenProps) {
  // Calculate primary personality type
  const primaryType = Object.entries(quizState.scores)
    .filter(([key]) => ['builder', 'designer', 'debugger', 'collaborator'].includes(key))
    .sort(([,a], [,b]) => b - a)[0][0];

  const personality = personalityTypes[primaryType];

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        {/* Results Header */}
        <div className="text-center mb-8 animate-slide-up">
          <div className="mb-6">
            <div className="w-32 h-32 mx-auto mb-6 result-card rounded-full flex items-center justify-center shadow-xl">
              <i className={`${personality.icon} text-6xl`}></i>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-2">You're a {personality.name}!</h1>
            <p className="text-xl text-muted-foreground">{personality.subtitle}</p>
          </div>
        </div>

        {/* Primary Result Card */}
        <Card className="shadow-lg mb-8 animate-slide-up">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Your Engineering Personality</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {personality.description}
              </p>
            </div>

            {/* Traits */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center">
                  <i className="fas fa-star text-yellow-500 mr-2"></i>
                  Your Strengths
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  {personality.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start">
                      <i className="fas fa-check text-secondary mr-2 mt-1"></i>
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center">
                  <i className="fas fa-lightbulb text-orange-500 mr-2"></i>
                  Growth Areas
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  {personality.growthAreas.map((area, index) => (
                    <li key={index} className="flex items-start">
                      <i className="fas fa-arrow-up text-orange-500 mr-2 mt-1"></i>
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Score Breakdown */}
            <div className="border-t border-border pt-6">
              <h3 className="font-semibold text-lg mb-4">Your Score Breakdown</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="category-badge bg-primary/10 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-primary" data-testid="score-builder">
                    {quizState.scores.builder}
                  </div>
                  <div className="text-sm text-muted-foreground">Builder</div>
                </div>
                <div className="category-badge bg-purple-100 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600" data-testid="score-designer">
                    {quizState.scores.designer}
                  </div>
                  <div className="text-sm text-muted-foreground">Designer</div>
                </div>
                <div className="category-badge bg-orange-100 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600" data-testid="score-debugger">
                    {quizState.scores.debugger}
                  </div>
                  <div className="text-sm text-muted-foreground">Debugger</div>
                </div>
                <div className="category-badge bg-pink-100 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-pink-600" data-testid="score-collaborator">
                    {quizState.scores.collaborator}
                  </div>
                  <div className="text-sm text-muted-foreground">Collaborator</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Team Compatibility */}
        <Card className="shadow-lg mb-8 animate-slide-up">
          <CardContent className="p-8">
            <h3 className="font-semibold text-xl mb-4 flex items-center">
              <i className="fas fa-users text-primary mr-3"></i>
              Team Compatibility
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 bg-secondary/10 rounded-full flex items-center justify-center">
                  <i className="fas fa-drafting-compass text-secondary text-xl"></i>
                </div>
                <h4 className="font-medium mb-2">Works Great With</h4>
                <p className="text-sm text-muted-foreground">{personality.compatibility.worksGreatWith}</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 bg-orange-100 rounded-full flex items-center justify-center">
                  <i className="fas fa-search text-orange-500 text-xl"></i>
                </div>
                <h4 className="font-medium mb-2">Complements</h4>
                <p className="text-sm text-muted-foreground">{personality.compatibility.complements}</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 bg-pink-100 rounded-full flex items-center justify-center">
                  <i className="fas fa-users text-pink-500 text-xl"></i>
                </div>
                <h4 className="font-medium mb-2">Collaborates With</h4>
                <p className="text-sm text-muted-foreground">{personality.compatibility.collaboratesWith}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <Button 
            onClick={onShareResults}
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-6 py-3 font-semibold transition-all duration-200 hover:scale-105"
            data-testid="button-share-results"
          >
            <i className="fas fa-share-alt mr-2"></i> Share Results
          </Button>
          <Button 
            variant="outline"
            onClick={onRestartQuiz}
            className="px-6 py-3 font-semibold transition-all duration-200"
            data-testid="button-retake-quiz"
          >
            <i className="fas fa-redo mr-2"></i> Take Again
          </Button>
          <Button 
            variant="ghost"
            onClick={onShowTypesModal}
            className="text-primary hover:text-primary/80 px-6 py-3 font-semibold transition-colors duration-200"
            data-testid="button-learn-more"
          >
            Learn About Other Types <i className="fas fa-arrow-right ml-2"></i>
          </Button>
        </div>
      </div>
    </div>
  );
}
