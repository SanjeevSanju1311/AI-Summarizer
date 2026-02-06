
import React, { useState } from 'react';
import { QuizQuestion, QuizType, QuizResult } from '../types';
import { validateShortAnswer } from '../services/geminiService';
import { Loader2, Send, BrainCircuit, CheckCircle, XCircle } from 'lucide-react';

interface QuizSectionProps {
  questions: QuizQuestion[];
  onComplete: (result: QuizResult) => void;
}

const QuizSection: React.FC<QuizSectionProps> = ({ questions, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validations, setValidations] = useState<Record<string, { isCorrect: boolean; feedback: string }>>({});

  const handleAnswerChange = (questionId: string, answer: string) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const nextQuestion = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const calculateFinalResults = async () => {
    setIsSubmitting(true);
    const newValidations: Record<string, { isCorrect: boolean; feedback: string }> = {};
    let score = 0;

    for (const q of questions) {
      const userAns = userAnswers[q.id] || "";
      if (q.type === QuizType.MCQ) {
        const isCorrect = userAns === q.correctAnswer;
        newValidations[q.id] = {
          isCorrect,
          feedback: isCorrect ? "Correct!" : `Wrong. Correct answer was: ${q.correctAnswer}`
        };
        if (isCorrect) score++;
      } else {
        const result = await validateShortAnswer(q.question, userAns, q.correctAnswer);
        newValidations[q.id] = result;
        if (result.isCorrect) score++;
      }
    }

    setValidations(newValidations);
    
    const performanceData = [
      { name: 'Correct', value: score },
      { name: 'Incorrect', value: questions.length - score },
    ];

    let overallFeedback = "";
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) overallFeedback = "Outstanding work! You have a very strong command of this material. Ready for the exam!";
    else if (percentage >= 50) overallFeedback = "Good effort, but there are areas to improve. Focus on the concepts you missed.";
    else overallFeedback = "Needs focus. Review the summary carefully and try the quiz again to reinforce your memory.";

    onComplete({
      score: percentage,
      total: questions.length,
      correctAnswers: score,
      feedback: overallFeedback,
      performanceData,
    });
    setIsSubmitting(false);
  };

  const q = questions[currentStep];

  return (
    <div className="max-w-4xl mx-auto mt-12 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      <div className="bg-indigo-600 p-6 text-white flex items-center justify-between">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <BrainCircuit /> Knowledge Assessment
        </h3>
        <span className="text-sm font-medium bg-indigo-500 px-3 py-1 rounded-full">
          Question {currentStep + 1} of {questions.length}
        </span>
      </div>

      <div className="p-8">
        <div className="mb-8">
          <h4 className="text-xl font-semibold text-gray-800 mb-6">{q.question}</h4>
          
          {q.type === QuizType.MCQ ? (
            <div className="space-y-3">
              {q.options?.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswerChange(q.id, option)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    userAnswers[q.id] === option 
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700 font-semibold' 
                      : 'border-gray-100 hover:border-gray-300 bg-white text-gray-700'
                  }`}
                >
                  <span className="inline-block w-8 h-8 rounded-full border text-center leading-7 mr-3 text-sm font-bold">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {option}
                </button>
              ))}
            </div>
          ) : (
            <textarea
              className="w-full p-4 border-2 border-gray-100 rounded-xl bg-white text-gray-900 focus:ring-2 focus:ring-indigo-500 outline-none min-h-[120px] transition-all"
              placeholder="Type your answer here..."
              value={userAnswers[q.id] || ""}
              onChange={(e) => handleAnswerChange(q.id, e.target.value)}
            />
          )}
        </div>

        <div className="flex justify-between items-center">
          <div className="w-1/2 bg-gray-100 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-500 h-full transition-all duration-500" 
              style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
            />
          </div>
          
          <div className="flex gap-4">
            {currentStep < questions.length - 1 ? (
              <button
                onClick={nextQuestion}
                disabled={!userAnswers[q.id]}
                className={`px-8 py-3 rounded-xl font-bold transition-all ${
                  !userAnswers[q.id] ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                Next Question
              </button>
            ) : (
              <button
                onClick={calculateFinalResults}
                disabled={isSubmitting || !userAnswers[q.id]}
                className={`px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${
                  isSubmitting || !userAnswers[q.id] ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700 shadow-lg'
                }`}
              >
                {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                Submit Results
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizSection;
