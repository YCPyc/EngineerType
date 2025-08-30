export interface QuizAnswer {
  text: string;
  points: Record<string, number>;
  icon: string;
  color: string;
}

export interface QuizQuestion {
  time: 'morning' | 'afternoon' | 'evening';
  timeEmoji: string;
  timeLabel: string;
  icon: string;
  question: string;
  answers: QuizAnswer[];
  image: string;
}

export interface QuizScores {
  builder: number;
  designer: number;
  debugger: number;
  collaborator: number;
  practical: number;
  perfectionist: number;
  specialist: number;
  generalist: number;
  teamPlayer: number;
  mentor: number;
  solo: number;
}

export interface PersonalityType {
  id: string;
  name: string;
  subtitle: string;
  icon: string;
  description: string;
  strengths: string[];
  growthAreas: string[];
  compatibility: {
    worksGreatWith: string;
    complements: string;
    collaboratesWith: string;
  };
}

export interface QuizState {
  currentQuestion: number;
  answers: number[];
  scores: QuizScores;
  isComplete: boolean;
}
