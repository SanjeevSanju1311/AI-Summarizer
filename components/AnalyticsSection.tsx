
import React from 'react';
import { QuizResult } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Award, Target, TrendingUp, RefreshCw } from 'lucide-react';

interface AnalyticsSectionProps {
  result: QuizResult;
  onReset: () => void;
}

const AnalyticsSection: React.FC<AnalyticsSectionProps> = ({ result, onReset }) => {
  const COLORS = ['#10B981', '#EF4444'];

  return (
    <div className="max-w-4xl mx-auto mt-12 space-y-8 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center text-center">
          <div className="p-4 bg-yellow-50 rounded-full mb-4">
            <Award className="text-yellow-600" size={32} />
          </div>
          <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Overall Score</span>
          <h4 className="text-4xl font-extrabold text-gray-900 mt-2">{Math.round(result.score)}%</h4>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center text-center">
          <div className="p-4 bg-blue-50 rounded-full mb-4">
            <Target className="text-blue-600" size={32} />
          </div>
          <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Questions Correct</span>
          <h4 className="text-4xl font-extrabold text-gray-900 mt-2">{result.correctAnswers} / {result.total}</h4>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center text-center">
          <div className="p-4 bg-green-50 rounded-full mb-4">
            <TrendingUp className="text-green-600" size={32} />
          </div>
          <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Proficiency</span>
          <h4 className="text-2xl font-extrabold text-gray-900 mt-2">
            {result.score >= 80 ? 'Master' : result.score >= 50 ? 'Developing' : 'Beginner'}
          </h4>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
          Performance Visualization
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={result.performanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {result.performanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="space-y-6">
            <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <BrainCircuit size={64} />
              </div>
              <h4 className="text-lg font-bold text-indigo-900 mb-2">Tutor's Recommendation</h4>
              <p className="text-indigo-800 leading-relaxed italic">
                {result.feedback}
              </p>
            </div>
            
            <button
              onClick={onReset}
              className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-black transition-all shadow-lg active:scale-95"
            >
              <RefreshCw size={20} /> Retake Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper component for icon
const BrainCircuit: React.FC<{size: number}> = ({size}) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    >
        <path d="M12 5V3a2 2 0 0 1 2-2h1.1a2 2 0 0 1 1.8 1.1l1.4 3.4c.5 1.1 1.8 1.5 2.8 1l.6-.3a2 2 0 0 1 2.8 2.1l-.1.6c-.1 1.1.6 2.1 1.7 2.3h1a2 2 0 0 1 2 2v1.1a2 2 0 0 1-1.1 1.8l-3.4 1.4c-1.1.5-1.5 1.8-1 2.8l.3.6a2 2 0 0 1-2.1 2.8l-.6-.1c-1.1-.1-2.1.6-2.3 1.7v1a2 2 0 0 1-2 2h-1.1a2 2 0 0 1-1.8-1.1l-1.4-3.4c-.5-1.1-1.8-1.5-2.8-1l-.6.3a2 2 0 0 1-2.8-2.1l.1-.6c.1-1.1-.6-2.1-1.7-2.3h-1a2 2 0 0 1-2-2v-1.1a2 2 0 0 1 1.1-1.8l3.4-1.4c1.1-.5 1.5-1.8 1-2.8l-.3-.6a2 2 0 0 1 2.1-2.8l.6.1c1.1.1 2.1-.6 2.3-1.7V5a2 2 0 0 1 2-2h1.1a2 2 0 0 1 1.8 1.1l1.4 3.4c.5 1.1 1.8 1.5 2.8 1l.6-.3a2 2 0 0 1 2.8 2.1l-.1.6c-.1 1.1.6 2.1 1.7 2.3h1a2 2 0 0 1 2 2v1.1a2 2 0 0 1-1.1 1.8l-3.4 1.4c-1.1.5-1.5 1.8-1 2.8l.3.6a2 2 0 0 1-2.1 2.8l-.6-.1c-1.1-.1-2.1.6-2.3 1.7V21"/>
        <path d="M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>
    </svg>
);

export default AnalyticsSection;
