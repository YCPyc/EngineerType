import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface WelcomeScreenProps {
  onStartQuiz: () => void;
}

export default function WelcomeScreen({ onStartQuiz }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl mx-auto text-center animate-fade-in">
        <div className="mb-8">
          <div className="engineer-icon mb-4">👨‍💻</div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            What Kind of Engineer Are You?
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Discover your engineering personality through a day in the life of a developer. 
            Are you a Builder, Designer, Debugger, or Collaborator?
          </p>
        </div>
        
        <Card className="shadow-lg mb-8">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="space-y-4">
                <h3 className="font-semibold text-lg flex items-center">
                  <i className="fas fa-clock text-primary mr-2"></i>
                  Quick & Fun
                </h3>
                <p className="text-muted-foreground">Just 10 questions covering your typical engineering day</p>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-lg flex items-center">
                  <i className="fas fa-share-alt text-secondary mr-2"></i>
                  Shareable Results
                </h3>
                <p className="text-muted-foreground">Share your engineering personality with your team</p>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-lg flex items-center">
                  <i className="fas fa-users text-purple-500 mr-2"></i>
                  Team Building
                </h3>
                <p className="text-muted-foreground">Perfect for understanding team dynamics</p>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-lg flex items-center">
                  <i className="fas fa-mobile-alt text-orange-500 mr-2"></i>
                  Mobile Friendly
                </h3>
                <p className="text-muted-foreground">Take it anywhere, on any device</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Button 
          onClick={onStartQuiz}
          size="lg"
          className="px-8 py-4 text-lg font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg"
          data-testid="button-start-quiz"
        >
          Start the Quiz <i className="fas fa-arrow-right ml-2"></i>
        </Button>
        
        <p className="text-sm text-muted-foreground mt-4">
          No registration required • Takes 3-5 minutes
        </p>
      </div>
    </div>
  );
}
