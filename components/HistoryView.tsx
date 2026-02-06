
import React from 'react';
import { HistoryItem } from '../types';
import { Trash2, Calendar, ChevronRight, BookOpen, BrainCircuit } from 'lucide-react';

interface HistoryViewProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onDelete: (id: string) => void;
}

const HistoryView: React.FC<HistoryViewProps> = ({ history, onSelect, onDelete }) => {
  if (history.length === 0) {
    return (
      <div className="max-w-4xl mx-auto mt-12 text-center p-12 bg-white rounded-2xl border border-dashed border-gray-200">
        <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Calendar className="text-gray-400" size={32} />
        </div>
        <h3 className="text-xl font-bold text-gray-800">No History Found</h3>
        <p className="text-gray-500 mt-2">Your generated study guides will appear here for quick access later.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-8 space-y-4">
      <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Calendar className="text-indigo-600" /> Study History
      </h3>
      <div className="grid grid-cols-1 gap-4">
        {history.sort((a, b) => b.timestamp - a.timestamp).map((item) => (
          <div 
            key={item.id}
            className="group bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-200 transition-all flex items-center justify-between"
          >
            <div 
              className="flex-1 cursor-pointer flex items-center gap-4"
              onClick={() => onSelect(item)}
            >
              <div className="bg-indigo-50 p-3 rounded-xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <BookOpen size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {item.summary.title}
                </h4>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Calendar size={12} />
                    {new Date(item.timestamp).toLocaleDateString()} {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  {item.results && (
                    <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <BrainCircuit size={10} />
                      Score: {Math.round(item.results.score)}%
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={() => onSelect(item)}
                className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                title="View Guide"
              >
                <ChevronRight size={20} />
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(item.id);
                }}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                title="Delete History"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryView;
