'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { useQuizStore } from '@/lib/store';
import { isValidUrl } from '@/lib/utils';

const questions = [
  {
    id: 'q1',
    section: 'Business Context',
    number: 1,
    question: "What's your website URL?",
    type: 'text',
    placeholder: 'https://yourwebsite.com',
    validation: isValidUrl,
    validationError: 'Please enter a valid URL',
  },
  {
    id: 'q2',
    section: 'Business Context',
    number: 2,
    question: "What's your main competitor's URL?",
    type: 'text',
    placeholder: 'https://competitor.com',
    validation: isValidUrl,
    validationError: 'Please enter a valid URL',
  },
  {
    id: 'q3',
    section: 'Business Context',
    number: 3,
    question: 'What industry are you in?',
    type: 'mcq',
    options: [
      { value: 'ecommerce', label: 'E-commerce (online store/products)' },
      { value: 'saas', label: 'SaaS (software/app)' },
      { value: 'service', label: 'Service Business (consulting/agency)' },
      { value: 'creative', label: 'Creative Agency' },
      { value: 'other', label: 'Other' },
    ],
  },
  {
    id: 'q4',
    section: 'Business Context',
    number: 4,
    question: "What's your annual revenue?",
    type: 'mcq',
    options: [
      { value: 'under-5l', label: 'Under ₹5 Lakh' },
      { value: '5l-20l', label: '₹5L - ₹20L' },
      { value: '20l-50l', label: '₹20L - ₹50L' },
      { value: '50l-2cr', label: '₹50L - ₹2 Crore' },
      { value: 'over-2cr', label: 'Over ₹2 Crore' },
    ],
  },
  {
    id: 'q5',
    section: 'Pain Points',
    number: 5,
    question: "What's your biggest website problem right now?",
    type: 'mcq',
    options: [
      { value: 'low-conversion', label: 'Low conversion rate / not enough leads' },
      { value: 'slow-speed', label: 'Slow loading speed / performance issues' },
      { value: 'outdated-design', label: 'Looks outdated / unprofessional design' },
      { value: 'poor-mobile', label: 'Poor mobile experience' },
      { value: 'hard-maintain', label: 'Hard to update content / maintain' },
    ],
  },
  {
    id: 'q6',
    section: 'Pain Points',
    number: 6,
    question: "What's your current conversion rate?",
    type: 'mcq',
    options: [
      { value: 'less-1', label: 'Less than 1%' },
      { value: '1-2', label: '1% - 2%' },
      { value: '2-3', label: '2% - 3%' },
      { value: '3-5', label: '3% - 5%' },
      { value: 'above-5', label: 'Above 5%' },
      { value: 'dont-know', label: "Don't know / haven't tracked" },
    ],
  },
  {
    id: 'q7',
    section: 'Pain Points',
    number: 7,
    question: 'How much monthly traffic do you get?',
    type: 'mcq',
    options: [
      { value: 'less-1k', label: 'Less than 1,000 visitors' },
      { value: '1k-5k', label: '1,000 - 5,000 visitors' },
      { value: '5k-10k', label: '5,000 - 10,000 visitors' },
      { value: '10k-50k', label: '10,000 - 50,000 visitors' },
      { value: 'over-50k', label: 'Over 50,000 visitors' },
    ],
  },
  {
    id: 'q8',
    section: 'Pain Points',
    number: 8,
    question: 'How many leads or sales per month?',
    type: 'mcq',
    options: [
      { value: 'less-10', label: 'Less than 10' },
      { value: '10-50', label: '10 - 50' },
      { value: '50-100', label: '50 - 100' },
      { value: '100-500', label: '100 - 500' },
      { value: 'over-500', label: 'Over 500' },
    ],
  },
  {
    id: 'q9',
    section: 'Aesthetics & Tech',
    number: 9,
    question: 'What design style do you prefer?',
    type: 'mcq',
    options: [
      { value: 'minimal', label: 'Minimal & Clean (simple, lots of whitespace)' },
      { value: 'bold', label: 'Bold & Vibrant (colorful, energetic)' },
      { value: 'luxury', label: 'Luxury & Premium (elegant, sophisticated)' },
      { value: 'playful', label: 'Playful & Creative (fun, unique)' },
      { value: 'corporate', label: 'Corporate & Professional (formal, trustworthy)' },
    ],
  },
  {
    id: 'q10',
    section: 'Aesthetics & Tech',
    number: 10,
    question: 'What platform is your current website on?',
    type: 'mcq',
    options: [
      { value: 'wordpress', label: 'WordPress' },
      { value: 'shopify', label: 'Shopify' },
      { value: 'webflow', label: 'Webflow' },
      { value: 'framer', label: 'Framer' },
      { value: 'wix', label: 'Wix / Squarespace' },
      { value: 'custom', label: 'Custom coded' },
      { value: 'other', label: 'Other' },
    ],
  },
  {
    id: 'q11',
    section: 'Aesthetics & Tech',
    number: 11,
    question: 'When was your last redesign?',
    type: 'mcq',
    options: [
      { value: 'never', label: 'Never redesigned' },
      { value: 'over-5y', label: 'More than 5 years ago' },
      { value: '3-5y', label: '3-5 years ago' },
      { value: '1-3y', label: '1-3 years ago' },
      { value: 'less-1y', label: 'Less than 1 year ago' },
    ],
  },
  {
    id: 'q12',
    section: 'Urgency & Decision',
    number: 12,
    question: "What's your timeline for this project?",
    type: 'mcq',
    options: [
      { value: 'urgent', label: 'Urgent (need it this month)' },
      { value: 'soon', label: 'Soon (1-3 months)' },
      { value: 'later', label: 'Later (3-6 months)' },
      { value: 'exploring', label: 'Just exploring options' },
    ],
  },
  {
    id: 'q13',
    section: 'Urgency & Decision',
    number: 13,
    question: "What's your budget range?",
    type: 'mcq',
    options: [
      { value: 'under-40k', label: 'Under ₹40,000' },
      { value: '40k-80k', label: '₹40,000 - ₹80,000' },
      { value: '80k-200k', label: '₹80,000 - ₹2,00,000' },
      { value: 'over-200k', label: 'Over ₹2,00,000' },
      { value: 'not-sure', label: 'Not sure yet' },
    ],
  },
  {
    id: 'q14',
    section: 'Urgency & Decision',
    number: 14,
    question: 'Are you the final decision maker?',
    type: 'mcq',
    options: [
      { value: 'yes', label: 'Yes, I make the final decision' },
      { value: 'influence', label: 'I have strong influence' },
      { value: 'need-approval', label: 'Need team/partner approval' },
      { value: 'researching', label: 'Just researching for now' },
    ],
  },
  {
    id: 'q15',
    section: 'Urgency & Decision',
    number: 15,
    question: "What happens if you don't fix this soon?",
    type: 'mcq',
    options: [
      { value: 'lose-revenue', label: 'Lose revenue to competitors' },
      { value: 'fall-behind', label: 'Fall behind in the market' },
      { value: 'miss-growth', label: 'Miss growth opportunities' },
      { value: 'nothing', label: 'Nothing urgent' },
    ],
  },
];

export default function QuizPage() {
  const router = useRouter();
  const {
    quizData,
    currentQuestion,
    updateAnswer,
    nextQuestion,
    prevQuestion,
    calculateScore,
    getClassification,
    setScore,
    setClassification,
  } = useQuizStore();

  const [inputError, setInputError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const question = questions[currentQuestion - 1];
  const answer = quizData[question.id as keyof typeof quizData] || '';

  const isAnswered = !!answer;

  const handleAnswerChange = (newAnswer: string) => {
    updateAnswer(question.id, newAnswer);
    setInputError('');
  };

  const handleNext = () => {
    if (question.type === 'text') {
      if (question.validation && !question.validation(answer)) {
        setInputError(question.validationError || 'Invalid input');
        return;
      }
    }

    if (currentQuestion === 15) {
      submitQuiz();
    } else {
      nextQuestion();
    }
  };

  const submitQuiz = async () => {
    setIsSubmitting(true);
    try {
      const score = calculateScore();
      const classification = getClassification(score);
      
      setScore(score);
      setClassification(classification);

      // Store in localStorage as backup
      localStorage.setItem(
        'quizResults',
        JSON.stringify({
          quizData,
          score,
          classification,
          timestamp: new Date().toISOString(),
        })
      );

      // Try to submit to API (graceful fallback if not available)
      try {
        await fetch('/api/submit-lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            quizData,
            score,
            classification,
            userUrl: quizData.q1,
            competitorUrl: quizData.q2,
            budget: quizData.q13,
          }),
        });
      } catch (err) {
        console.log('[Quiz] Could not reach API, using local data:', err);
      }

      // Redirect with query params
      router.push(
        `/results?score=${score}&classification=${encodeURIComponent(
          classification
        )}&budget=${quizData.q13}`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Progress Bar */}
      <div className="sticky top-0 z-10 border-b border-[#E5E5E5] bg-white">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="text-center mb-4">
            <p className="text-sm font-semibold text-[#FF5C00]">
              Question {currentQuestion} of 15
            </p>
          </div>
          <div className="h-2 bg-[#F7F7F7] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#FF6B00] to-[#FF5C00]"
              initial={{ width: 0 }}
              animate={{ width: `${(currentQuestion / 15) * 100}%` }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-6 py-12">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Question Header */}
          <div className="mb-12">
            <p className="text-sm font-medium text-[#6B6B6B] mb-2">
              {question.section}
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-[#0F0F0F] leading-tight">
              {question.question}
            </h1>
          </div>

          {/* Answer Options */}
          {question.type === 'text' ? (
            <div className="mb-12">
              <input
                type="url"
                value={answer}
                onChange={(e) => handleAnswerChange(e.target.value)}
                placeholder={question.placeholder}
                className={`w-full px-6 py-4 rounded-lg border-2 transition-colors ${
                  inputError
                    ? 'border-[#EF4444] bg-red-50'
                    : answer
                    ? 'border-[#FF5C00] bg-white'
                    : 'border-[#E5E5E5] bg-white'
                } focus:outline-none focus:border-[#FF5C00]`}
              />
              {inputError && (
                <p className="text-sm text-[#EF4444] mt-2">{inputError}</p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 mb-12">
              {question.options?.map((option) => (
                <motion.button
                  key={option.value}
                  onClick={() => handleAnswerChange(option.value)}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    answer === option.value
                      ? 'border-[#FF5C00] bg-orange-50'
                      : 'border-[#E5E5E5] bg-white hover:border-[#FF5C00]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                        answer === option.value
                          ? 'bg-[#FF5C00] border-[#FF5C00]'
                          : 'border-[#E5E5E5]'
                      }`}
                    >
                      {answer === option.value && (
                        <Check className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <span className="font-medium text-[#0F0F0F]">
                      {option.label}
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between gap-4 mt-16">
          <button
            onClick={prevQuestion}
            disabled={currentQuestion === 1}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              currentQuestion === 1
                ? 'text-[#B0B0B0] cursor-not-allowed'
                : 'text-[#0F0F0F] hover:bg-[#F7F7F7]'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>

          <button
            onClick={handleNext}
            disabled={!isAnswered || isSubmitting}
            className={`flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition-all ${
              !isAnswered || isSubmitting
                ? 'bg-[#CCCCCC] cursor-not-allowed'
                : 'bg-gradient-to-r from-[#FF6B00] to-[#FF5C00] hover:-translate-y-1 shadow-lg hover:shadow-xl'
            }`}
          >
            {currentQuestion === 15 ? 'Submit' : 'Next'}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
