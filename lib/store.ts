import { create } from 'zustand';

export interface QuizData {
  q1?: string; // Website URL
  q2?: string; // Competitor URL
  q3?: string; // Industry
  q4?: string; // Annual revenue
  q5?: string; // Biggest problem
  q6?: string; // Conversion rate
  q7?: string; // Monthly traffic
  q8?: string; // Leads/sales per month
  q9?: string; // Design style
  q10?: string; // Current platform
  q11?: string; // Last redesign
  q12?: string; // Timeline
  q13?: string; // Budget range
  q14?: string; // Decision maker
  q15?: string; // Consequence
}

export type Classification = 'Nuclear Hot' | 'Hot' | 'Warm' | 'Cool' | 'Cold';

interface QuizStore {
  quizData: QuizData;
  currentQuestion: number;
  score: number;
  classification: Classification;
  
  updateAnswer: (questionId: string, answer: string) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  setCurrentQuestion: (questionNum: number) => void;
  calculateScore: () => number;
  getClassification: (score: number) => Classification;
  resetQuiz: () => void;
  setScore: (score: number) => void;
  setClassification: (classification: Classification) => void;
}

const initialQuizData: QuizData = {
  q1: '',
  q2: '',
  q3: '',
  q4: '',
  q5: '',
  q6: '',
  q7: '',
  q8: '',
  q9: '',
  q10: '',
  q11: '',
  q12: '',
  q13: '',
  q14: '',
  q15: '',
};

export const useQuizStore = create<QuizStore>((set, get) => ({
  quizData: initialQuizData,
  currentQuestion: 1,
  score: 0,
  classification: 'Cold',

  updateAnswer: (questionId: string, answer: string) =>
    set((state) => ({
      quizData: {
        ...state.quizData,
        [questionId]: answer,
      },
    })),

  nextQuestion: () =>
    set((state) => ({
      currentQuestion: Math.min(state.currentQuestion + 1, 15),
    })),

  prevQuestion: () =>
    set((state) => ({
      currentQuestion: Math.max(state.currentQuestion - 1, 1),
    })),

  setCurrentQuestion: (questionNum: number) =>
    set({ currentQuestion: Math.max(1, Math.min(15, questionNum)) }),

  calculateScore: () => {
    const state = get();
    let totalScore = 0;

    // Q4: Revenue (0-10 pts)
    const revenueMap: Record<string, number> = {
      'under-5l': 0,
      '5l-20l': 2,
      '20l-50l': 5,
      '50l-2cr': 8,
      'over-2cr': 10,
    };
    totalScore += revenueMap[state.quizData.q4 || ''] || 0;

    // Q5: Pain severity (0-10 pts)
    const painMap: Record<string, number> = {
      'low-conversion': 10,
      'slow-speed': 8,
      'outdated-design': 7,
      'poor-mobile': 8,
      'hard-maintain': 5,
    };
    totalScore += painMap[state.quizData.q5 || ''] || 0;

    // Q6: Conversion rate (0-5 pts)
    const conversionMap: Record<string, number> = {
      'less-1': 5,
      '1-2': 4,
      '2-3': 3,
      '3-5': 2,
      'above-5': 0,
      'dont-know': 2,
    };
    totalScore += conversionMap[state.quizData.q6 || ''] || 0;

    // Q7: Traffic (0-5 pts)
    const trafficMap: Record<string, number> = {
      'less-1k': 0,
      '1k-5k': 1,
      '5k-10k': 2,
      '10k-50k': 3,
      'over-50k': 5,
    };
    totalScore += trafficMap[state.quizData.q7 || ''] || 0;

    // Q11: Design need (0-10 pts)
    const designMap: Record<string, number> = {
      'never': 10,
      'over-5y': 10,
      '3-5y': 8,
      '1-3y': 5,
      'less-1y': 2,
    };
    totalScore += designMap[state.quizData.q11 || ''] || 0;

    // Q12: Urgency (0-20 pts)
    const urgencyMap: Record<string, number> = {
      'urgent': 20,
      'soon': 12,
      'later': 6,
      'exploring': 0,
    };
    totalScore += urgencyMap[state.quizData.q12 || ''] || 0;

    // Q13: Budget (0-15 pts)
    const budgetMap: Record<string, number> = {
      'under-40k': 0,
      '40k-80k': 5,
      '80k-200k': 10,
      'over-200k': 15,
      'not-sure': 5,
    };
    totalScore += budgetMap[state.quizData.q13 || ''] || 0;

    // Q14: Decision power (0-10 pts)
    const decisionMap: Record<string, number> = {
      'yes': 10,
      'influence': 7,
      'need-approval': 4,
      'researching': 0,
    };
    totalScore += decisionMap[state.quizData.q14 || ''] || 0;

    // Q15: Consequence (0-5 pts)
    const consequenceMap: Record<string, number> = {
      'lose-revenue': 5,
      'fall-behind': 4,
      'miss-growth': 3,
      'nothing': 0,
    };
    totalScore += consequenceMap[state.quizData.q15 || ''] || 0;

    return Math.min(totalScore, 80);
  },

  getClassification: (score: number): Classification => {
    if (score >= 65) return 'Nuclear Hot';
    if (score >= 50) return 'Hot';
    if (score >= 35) return 'Warm';
    if (score >= 20) return 'Cool';
    return 'Cold';
  },

  setScore: (score: number) => set({ score }),
  setClassification: (classification: Classification) => set({ classification }),

  resetQuiz: () =>
    set({
      quizData: initialQuizData,
      currentQuestion: 1,
      score: 0,
      classification: 'Cold',
    }),
}));
