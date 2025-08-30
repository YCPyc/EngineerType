import { useState } from 'react';
import WelcomeScreen from '@/components/quiz/welcome-screen';
import QuizScreen from '@/components/quiz/quiz-screen';
import ResultsScreen from '@/components/quiz/results-screen';
import PersonalityTypesModal from '@/components/quiz/personality-types-modal';
import { QuizState } from '@/lib/quiz-types';

export default function Quiz() {
  const [gameState, setGameState] = useState<'welcome' | 'quiz' | 'results'>('welcome');
  const [showTypesModal, setShowTypesModal] = useState(false);
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestion: 0,
    answers: [],
    scores: {
      builder: 0,
      designer: 0,
      debugger: 0,
      collaborator: 0,
      practical: 0,
      perfectionist: 0,
      specialist: 0,
      generalist: 0,
      teamPlayer: 0,
      mentor: 0,
      solo: 0
    },
    isComplete: false
  });

  const handleStartQuiz = () => {
    setGameState('quiz');
  };

  const handleQuizComplete = (finalState: QuizState) => {
    setQuizState(finalState);
    setGameState('results');
  };

  const handleRestartQuiz = () => {
    setQuizState({
      currentQuestion: 0,
      answers: [],
      scores: {
        builder: 0,
        designer: 0,
        debugger: 0,
        collaborator: 0,
        practical: 0,
        perfectionist: 0,
        specialist: 0,
        generalist: 0,
        teamPlayer: 0,
        mentor: 0,
        solo: 0
      },
      isComplete: false
    });
    setGameState('welcome');
  };

  const handleShareResults = async () => {
    const primaryType = Object.entries(quizState.scores)
      .filter(([key]) => ['builder', 'designer', 'debugger', 'collaborator'].includes(key))
      .sort(([,a], [,b]) => b - a)[0][0];

    const shareData = {
      title: 'What Kind of Engineer Are You?',
      text: `I just discovered I'm a ${primaryType.charAt(0).toUpperCase() + primaryType.slice(1)} engineer! Take the quiz to find your engineering personality type.`,
      url: window.location.href
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // User cancelled sharing
      }
    } else {
      try {
        await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
        // You could add a toast notification here
        alert('Results copied to clipboard!');
      } catch (err) {
        alert('Unable to share results. Please copy the URL manually.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {gameState === 'welcome' && (
        <WelcomeScreen onStartQuiz={handleStartQuiz} />
      )}
      
      {gameState === 'quiz' && (
        <QuizScreen 
          quizState={quizState}
          onQuizStateChange={setQuizState}
          onQuizComplete={handleQuizComplete}
        />
      )}
      
      {gameState === 'results' && (
        <ResultsScreen 
          quizState={quizState}
          onRestartQuiz={handleRestartQuiz}
          onShareResults={handleShareResults}
          onShowTypesModal={() => setShowTypesModal(true)}
        />
      )}

      {showTypesModal && (
        <PersonalityTypesModal onClose={() => setShowTypesModal(false)} />
      )}
    </div>
  );
}
