import { QuizQuestion, PersonalityType } from './quiz-types';

export const quizQuestions: QuizQuestion[] = [
  {
    time: 'morning',
    timeEmoji: '🌅',
    timeLabel: 'Morning',
    icon: 'fas fa-coffee',
    question: "You start your day with a fresh cup of coffee. What's the first thing you do?",
    answers: [
      { 
        text: "Open your IDE and jump into coding features", 
        points: { builder: 1, practical: 1 }, 
        icon: 'fas fa-rocket', 
        color: 'bg-primary' 
      },
      { 
        text: "Review design docs and sketch out system changes", 
        points: { designer: 1, perfectionist: 1 }, 
        icon: 'fas fa-drafting-compass', 
        color: 'bg-purple-500' 
      },
      { 
        text: "Check bug reports and triage critical issues", 
        points: { debugger: 1, specialist: 1 }, 
        icon: 'fas fa-search', 
        color: 'bg-orange-500' 
      },
      { 
        text: "Hop into Slack and see what teammates need help with", 
        points: { collaborator: 1, generalist: 1 }, 
        icon: 'fas fa-users', 
        color: 'bg-pink-500' 
      }
    ]
  },
  {
    time: 'morning',
    timeEmoji: '🌅',
    timeLabel: 'Morning',
    icon: 'fas fa-microphone',
    question: "Daily stand-up meeting begins. You…",
    answers: [
      { 
        text: "Keep it short and update only what's shipping today", 
        points: { builder: 1, practical: 1 }, 
        icon: 'fas fa-rocket', 
        color: 'bg-primary' 
      },
      { 
        text: "Ask clarifying questions about long-term architecture", 
        points: { designer: 1, perfectionist: 1 }, 
        icon: 'fas fa-drafting-compass', 
        color: 'bg-purple-500' 
      },
      { 
        text: "Share a debugging insight you found late last night", 
        points: { debugger: 1, specialist: 1 }, 
        icon: 'fas fa-search', 
        color: 'bg-orange-500' 
      },
      { 
        text: "Offer to pair program with a teammate who's stuck", 
        points: { collaborator: 1, generalist: 1 }, 
        icon: 'fas fa-users', 
        color: 'bg-pink-500' 
      }
    ]
  },
  {
    time: 'morning',
    timeEmoji: '🌅',
    timeLabel: 'Morning',
    icon: 'fas fa-lightbulb',
    question: "Your manager gives you a vague new feature request. You…",
    answers: [
      { 
        text: "Code a quick prototype right away", 
        points: { builder: 1, generalist: 1 }, 
        icon: 'fas fa-rocket', 
        color: 'bg-primary' 
      },
      { 
        text: "Write a detailed design plan before coding", 
        points: { designer: 1, perfectionist: 1 }, 
        icon: 'fas fa-drafting-compass', 
        color: 'bg-purple-500' 
      },
      { 
        text: "Ask probing questions to uncover tricky edge cases", 
        points: { debugger: 1, specialist: 1 }, 
        icon: 'fas fa-search', 
        color: 'bg-orange-500' 
      },
      { 
        text: "Suggest a brainstorming workshop with teammates", 
        points: { collaborator: 1, teamPlayer: 1 }, 
        icon: 'fas fa-users', 
        color: 'bg-pink-500' 
      }
    ]
  },
  {
    time: 'afternoon',
    timeEmoji: '☀️',
    timeLabel: 'Afternoon',
    icon: 'fas fa-bug',
    question: "You're in the zone coding when you hit an unexpected error. You…",
    answers: [
      { 
        text: "Hack around it to keep progress moving", 
        points: { builder: 1, practical: 1 }, 
        icon: 'fas fa-rocket', 
        color: 'bg-primary' 
      },
      { 
        text: "Pause and refactor your approach from scratch", 
        points: { designer: 1, perfectionist: 1 }, 
        icon: 'fas fa-drafting-compass', 
        color: 'bg-purple-500' 
      },
      { 
        text: "Methodically debug until you isolate the root cause", 
        points: { debugger: 1, specialist: 1 }, 
        icon: 'fas fa-search', 
        color: 'bg-orange-500' 
      },
      { 
        text: "Ask a teammate to rubber-duck with you", 
        points: { collaborator: 1, teamPlayer: 1 }, 
        icon: 'fas fa-users', 
        color: 'bg-pink-500' 
      }
    ]
  },
  {
    time: 'afternoon',
    timeEmoji: '☀️',
    timeLabel: 'Afternoon',
    icon: 'fas fa-code-branch',
    question: "A teammate submits messy code for review. You…",
    answers: [
      { 
        text: "Fix the worst parts quickly and merge", 
        points: { builder: 1, practical: 1 }, 
        icon: 'fas fa-rocket', 
        color: 'bg-primary' 
      },
      { 
        text: "Suggest a cleaner design pattern", 
        points: { designer: 1, perfectionist: 1 }, 
        icon: 'fas fa-drafting-compass', 
        color: 'bg-purple-500' 
      },
      { 
        text: "Look for hidden bugs in the code", 
        points: { debugger: 1, specialist: 1 }, 
        icon: 'fas fa-search', 
        color: 'bg-orange-500' 
      },
      { 
        text: "Leave collaborative comments to guide them", 
        points: { collaborator: 1, mentor: 1 }, 
        icon: 'fas fa-users', 
        color: 'bg-pink-500' 
      }
    ]
  },
  {
    time: 'afternoon',
    timeEmoji: '☀️',
    timeLabel: 'Afternoon',
    icon: 'fas fa-utensils',
    question: "Lunch break! What's your style?",
    answers: [
      { 
        text: "Grab something fast and eat at your desk", 
        points: { practical: 1, solo: 1 }, 
        icon: 'fas fa-clock', 
        color: 'bg-gray-500' 
      },
      { 
        text: "Sketch ideas in your notebook over lunch", 
        points: { designer: 1, perfectionist: 1 }, 
        icon: 'fas fa-drafting-compass', 
        color: 'bg-purple-500' 
      },
      { 
        text: "Keep thinking about that bug you couldn't solve", 
        points: { debugger: 1 }, 
        icon: 'fas fa-search', 
        color: 'bg-orange-500' 
      },
      { 
        text: "Eat with teammates and talk shop", 
        points: { collaborator: 1 }, 
        icon: 'fas fa-users', 
        color: 'bg-pink-500' 
      }
    ]
  },
  {
    time: 'afternoon',
    timeEmoji: '☀️',
    timeLabel: 'Afternoon',
    icon: 'fas fa-presentation',
    question: "After lunch, product wants a quick demo for leadership tomorrow. You…",
    answers: [
      { 
        text: "Build a scrappy MVP in record time", 
        points: { builder: 1, generalist: 1 }, 
        icon: 'fas fa-rocket', 
        color: 'bg-primary' 
      },
      { 
        text: "Insist on preparing a structured design doc", 
        points: { designer: 1, perfectionist: 1 }, 
        icon: 'fas fa-drafting-compass', 
        color: 'bg-purple-500' 
      },
      { 
        text: "Warn them about risks and possible bugs", 
        points: { debugger: 1, specialist: 1 }, 
        icon: 'fas fa-search', 
        color: 'bg-orange-500' 
      },
      { 
        text: "Rally the team to split tasks and prep together", 
        points: { collaborator: 1, teamPlayer: 1 }, 
        icon: 'fas fa-users', 
        color: 'bg-pink-500' 
      }
    ]
  },
  {
    time: 'evening',
    timeEmoji: '🌇',
    timeLabel: 'Evening',
    icon: 'fas fa-exclamation-triangle',
    question: "It's 5:30pm and a production bug appears. You…",
    answers: [
      { 
        text: "Patch it immediately and redeploy", 
        points: { builder: 1, practical: 1 }, 
        icon: 'fas fa-rocket', 
        color: 'bg-primary' 
      },
      { 
        text: "Log/document carefully for tomorrow's fix", 
        points: { designer: 1, specialist: 1 }, 
        icon: 'fas fa-drafting-compass', 
        color: 'bg-purple-500' 
      },
      { 
        text: "Stay late to root-cause it fully", 
        points: { debugger: 1, perfectionist: 1 }, 
        icon: 'fas fa-search', 
        color: 'bg-orange-500' 
      },
      { 
        text: "Jump on a call with teammates to solve it together", 
        points: { collaborator: 1, teamPlayer: 1 }, 
        icon: 'fas fa-users', 
        color: 'bg-pink-500' 
      }
    ]
  },
  {
    time: 'evening',
    timeEmoji: '🌇',
    timeLabel: 'Evening',
    icon: 'fas fa-broom',
    question: "Before wrapping up, you clean your workspace. What do you do?",
    answers: [
      { 
        text: "Close laptop — done is better than perfect", 
        points: { builder: 1, practical: 1 }, 
        icon: 'fas fa-rocket', 
        color: 'bg-primary' 
      },
      { 
        text: "Refactor code a little before committing", 
        points: { designer: 1, perfectionist: 1 }, 
        icon: 'fas fa-drafting-compass', 
        color: 'bg-purple-500' 
      },
      { 
        text: "Double-check logs/tests one more time", 
        points: { debugger: 1, specialist: 1 }, 
        icon: 'fas fa-search', 
        color: 'bg-orange-500' 
      },
      { 
        text: "Write handoff notes for teammates", 
        points: { collaborator: 1, generalist: 1 }, 
        icon: 'fas fa-users', 
        color: 'bg-pink-500' 
      }
    ]
  },
  {
    time: 'evening',
    timeEmoji: '🌇',
    timeLabel: 'Evening',
    icon: 'fas fa-heart',
    question: "At the end of the day, what makes you happiest?",
    answers: [
      { 
        text: "Shipping something new", 
        points: { builder: 1 }, 
        icon: 'fas fa-rocket', 
        color: 'bg-primary' 
      },
      { 
        text: "Elegant, scalable designs", 
        points: { designer: 1 }, 
        icon: 'fas fa-drafting-compass', 
        color: 'bg-purple-500' 
      },
      { 
        text: "Solving that one tricky bug", 
        points: { debugger: 1 }, 
        icon: 'fas fa-search', 
        color: 'bg-orange-500' 
      },
      { 
        text: "Helping teammates succeed", 
        points: { collaborator: 1 }, 
        icon: 'fas fa-users', 
        color: 'bg-pink-500' 
      }
    ]
  }
];

export const personalityTypes: Record<string, PersonalityType> = {
  builder: {
    id: 'builder',
    name: 'Builder',
    subtitle: 'The Ship-It Engineer',
    icon: 'fas fa-rocket',
    description: "You're the type of engineer who believes in rapid iteration and getting things done. You prefer building working prototypes over endless planning, and you're always looking for ways to ship features faster while maintaining quality.",
    strengths: [
      "Quick to prototype and iterate",
      "Practical problem-solving approach",
      "Excellent at shipping features",
      "Adapts quickly to change"
    ],
    growthAreas: [
      "Consider long-term architecture",
      "Balance speed with documentation",
      "Engage more in design reviews"
    ],
    compatibility: {
      worksGreatWith: "Designers who can provide clear specs for rapid implementation",
      complements: "Debuggers who can catch issues in fast-moving code",
      collaboratesWith: "Team players who can coordinate rapid feature releases"
    }
  },
  designer: {
    id: 'designer',
    name: 'Designer',
    subtitle: 'The Architecture Engineer',
    icon: 'fas fa-drafting-compass',
    description: "You excel at creating elegant, scalable system designs. You believe that proper planning and architecture save time in the long run, and you're passionate about clean, maintainable code.",
    strengths: [
      "Creates scalable system architectures",
      "Thinks ahead to prevent technical debt",
      "Writes clean, maintainable code",
      "Excellent at system planning"
    ],
    growthAreas: [
      "Balance perfection with shipping",
      "Include team in design process",
      "Consider practical constraints"
    ],
    compatibility: {
      worksGreatWith: "Builders who can implement clean designs quickly",
      complements: "Collaborators who ensure designs meet team needs",
      collaboratesWith: "Specialists who provide domain expertise"
    }
  },
  debugger: {
    id: 'debugger',
    name: 'Debugger',
    subtitle: 'The Problem-Solver Engineer',
    icon: 'fas fa-search',
    description: "You have a natural talent for finding and fixing complex issues. You enjoy diving deep into problems, understanding root causes, and ensuring systems are robust and reliable.",
    strengths: [
      "Exceptional at root-cause analysis",
      "Thorough testing and validation",
      "System reliability focus",
      "Complex problem solving"
    ],
    growthAreas: [
      "Balance perfection with progress",
      "Share knowledge with team",
      "Consider feature development"
    ],
    compatibility: {
      worksGreatWith: "Builders who need quality assurance for fast development",
      complements: "Designers who create systems that need debugging",
      collaboratesWith: "Team players who coordinate complex investigations"
    }
  },
  collaborator: {
    id: 'collaborator',
    name: 'Collaborator',
    subtitle: 'The Team-First Engineer',
    icon: 'fas fa-users',
    description: "You prioritize team success and believe that great software is built by great teams. You excel at mentoring, knowledge sharing, and coordinating complex projects across multiple stakeholders.",
    strengths: [
      "Excellent at team coordination",
      "Natural mentor and teacher",
      "Bridges communication gaps",
      "Facilitates knowledge sharing"
    ],
    growthAreas: [
      "Balance team focus with technical depth",
      "Develop specialized expertise",
      "Take ownership of technical decisions"
    ],
    compatibility: {
      worksGreatWith: "All personality types as the team connector",
      complements: "Specialists who need help sharing knowledge",
      collaboratesWith: "Everyone - you're the team glue!"
    }
  }
};
