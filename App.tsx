
import React, { useState, useEffect } from 'react';
import { AppState, QuizResult, HistoryItem } from './types';
import { processExamContent } from './services/geminiService';
import FileUpload from './components/FileUpload';
import SummarySection from './components/SummarySection';
import QuizSection from './components/QuizSection';
import AnalyticsSection from './components/AnalyticsSection';
import HistoryView from './components/HistoryView';
import { GraduationCap, BookOpen, PenTool, BarChart3, ChevronRight, RotateCcw, Clock } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const savedHistory = localStorage.getItem('exampro_history');
    return {
      isProcessing: false,
      summary: null,
      quiz: null,
      results: null,
      history: savedHistory ? JSON.parse(savedHistory) : [],
      error: null,
    };
  });

  const [activeTab, setActiveTab] = useState<'upload' | 'summary' | 'quiz' | 'analytics' | 'history'>('upload');

  // Sync history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('exampro_history', JSON.stringify(state.history));
  }, [state.history]);

  const handleProcess = async (input: { text?: string; base64?: string; mimeType?: string }) => {
    setState(prev => ({ ...prev, isProcessing: true, error: null }));
    try {
      const { summaryData, quizData } = await processExamContent({
        text: input.text,
        base64Image: input.base64,
        mimeType: input.mimeType,
      });

      const newHistoryItem: HistoryItem = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        summary: summaryData,
        quiz: quizData,
        results: null,
      };

      setState(prev => ({
        ...prev,
        isProcessing: false,
        summary: summaryData,
        quiz: quizData,
        results: null,
        history: [newHistoryItem, ...prev.history],
      }));
      setActiveTab('summary');
    } catch (err: any) {
      console.error(err);
      setState(prev => ({ ...prev, isProcessing: false, error: "Failed to process content. Please ensure your API key is valid and try again." }));
    }
  };

  const handleQuizComplete = (result: QuizResult) => {
    setState(prev => {
      // Update the current history item with the quiz results
      const updatedHistory = prev.history.map(item => {
        if (item.summary === prev.summary && item.quiz === prev.quiz) {
          return { ...item, results: result };
        }
        return item;
      });

      return {
        ...prev,
        results: result,
        history: updatedHistory
      };
    });
    setActiveTab('analytics');
  };

  const deleteHistoryItem = (id: string) => {
    setState(prev => ({
      ...prev,
      history: prev.history.filter(item => item.id !== id)
    }));
  };

  const selectHistoryItem = (item: HistoryItem) => {
    setState(prev => ({
      ...prev,
      summary: item.summary,
      quiz: item.quiz,
      results: item.results
    }));
    setActiveTab('summary');
  };

  const resetAll = () => {
    setState(prev => ({
      ...prev,
      isProcessing: false,
      summary: null,
      quiz: null,
      results: null,
      error: null,
    }));
    setActiveTab('upload');
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={resetAll}>
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <GraduationCap size={24} />
            </div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">ExamPro <span className="text-indigo-600">AI</span></h1>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => state.summary && setActiveTab('summary')}
              className={`flex items-center gap-2 text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === 'summary' ? 'text-indigo-600' : 'text-gray-400'}`}
              disabled={!state.summary}
            >
              <BookOpen size={18} /> Summary
            </button>
            <button 
              onClick={() => state.quiz && setActiveTab('quiz')}
              className={`flex items-center gap-2 text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === 'quiz' ? 'text-indigo-600' : 'text-gray-400'}`}
              disabled={!state.quiz}
            >
              <PenTool size={18} /> Quiz
            </button>
            <button 
              onClick={() => state.results && setActiveTab('analytics')}
              className={`flex items-center gap-2 text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === 'analytics' ? 'text-indigo-600' : 'text-gray-400'}`}
              disabled={!state.results}
            >
              <BarChart3 size={18} /> Analytics
            </button>
            <div className="w-[1px] h-6 bg-gray-200 mx-2" />
            <button 
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-2 text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === 'history' ? 'text-indigo-600' : 'text-gray-400'}`}
            >
              <Clock size={18} /> History
            </button>
          </nav>

          <button 
            onClick={resetAll}
            className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"
            title="Start New Session"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {state.error && (
          <div className="max-w-4xl mx-auto mb-8 p-4 bg-red-50 border border-red-100 rounded-xl text-red-700 flex items-center gap-3">
            <span className="font-bold">Error:</span> {state.error}
          </div>
        )}

        {activeTab === 'upload' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="text-center mb-12">
              <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
                Dominate Your Exams with <span className="text-indigo-600 underline decoration-indigo-200">AI Intelligence</span>
              </h2>
              <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                Upload your notes, textbooks, or lecture images. Get instant summaries and custom quizzes to master your subjects.
              </p>
            </div>
            <FileUpload onProcess={handleProcess} isProcessing={state.isProcessing} />
          </div>
        )}

        {activeTab === 'summary' && state.summary && (
          <div className="animate-in fade-in duration-500">
             <div className="flex justify-center mb-8">
                <button 
                    onClick={() => setActiveTab('quiz')}
                    className="px-10 py-4 bg-indigo-600 text-white rounded-full font-bold shadow-xl hover:bg-indigo-700 transform hover:scale-105 transition-all flex items-center gap-3"
                >
                    Ready for the Quiz? <ChevronRight size={20} />
                </button>
             </div>
             <SummarySection data={state.summary} />
          </div>
        )}

        {activeTab === 'quiz' && state.quiz && (
          <div className="animate-in fade-in duration-500">
             <QuizSection questions={state.quiz} onComplete={handleQuizComplete} />
          </div>
        )}

        {activeTab === 'analytics' && state.results && (
          <div className="animate-in fade-in duration-500">
             <AnalyticsSection result={state.results} onReset={() => setActiveTab('quiz')} />
          </div>
        )}

        {activeTab === 'history' && (
          <div className="animate-in fade-in duration-500">
            <HistoryView 
              history={state.history} 
              onSelect={selectHistoryItem} 
              onDelete={deleteHistoryItem} 
            />
          </div>
        )}
      </main>

      {/* Persistent Call-to-Action / Mobile Nav */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md px-6 py-3 rounded-full shadow-2xl border border-white/20 flex items-center gap-6 md:hidden">
        <button 
          onClick={() => setActiveTab('upload')}
          className={`p-2 rounded-full ${activeTab === 'upload' ? 'bg-indigo-600 text-white' : 'text-gray-400'}`}
        >
          <PenTool size={20} />
        </button>
        <button 
          disabled={!state.summary}
          onClick={() => setActiveTab('summary')}
          className={`p-2 rounded-full ${activeTab === 'summary' ? 'bg-indigo-600 text-white' : 'text-gray-400 disabled:opacity-30'}`}
        >
          <BookOpen size={20} />
        </button>
        <button 
          disabled={!state.quiz}
          onClick={() => setActiveTab('quiz')}
          className={`p-2 rounded-full ${activeTab === 'quiz' ? 'bg-indigo-600 text-white' : 'text-gray-400 disabled:opacity-30'}`}
        >
          <BrainCircuit size={20} />
        </button>
        <button 
          disabled={!state.results}
          onClick={() => setActiveTab('analytics')}
          className={`p-2 rounded-full ${activeTab === 'analytics' ? 'bg-indigo-600 text-white' : 'text-gray-400 disabled:opacity-30'}`}
        >
          <BarChart3 size={20} />
        </button>
        <button 
          onClick={() => setActiveTab('history')}
          className={`p-2 rounded-full ${activeTab === 'history' ? 'bg-indigo-600 text-white' : 'text-gray-400'}`}
        >
          <Clock size={20} />
        </button>
      </div>
    </div>
  );
};

// SVG helper for mobile nav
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

export default App;
