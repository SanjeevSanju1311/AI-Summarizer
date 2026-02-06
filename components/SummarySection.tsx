
import React from 'react';
import { Download, CheckCircle2, FileDown } from 'lucide-react';
import { SummaryData } from '../types';

interface SummarySectionProps {
  data: SummaryData;
}

const SummarySection: React.FC<SummarySectionProps> = ({ data }) => {
  const downloadAsTxt = () => {
    const content = `
TITLE: ${data.title}
------------------------------------------
KEY CONCEPTS:
${data.keyConcepts.map(c => `- ${c}`).join('\n')}

DETAILED SUMMARY:
${data.detailedSummary}

CONCLUSION:
${data.conclusion}
    `;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.title.replace(/\s+/g, '_')}_summary.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto mt-12 space-y-8 print:mt-0">
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 print:shadow-none print:border-none">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-3xl font-extrabold text-indigo-900">{data.title}</h2>
          <div className="flex gap-2 print:hidden">
            <button
              onClick={downloadAsTxt}
              className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors border border-indigo-100 flex items-center gap-2 text-sm font-semibold"
            >
              <Download size={18} /> TXT
            </button>
            <button
              onClick={handlePrint}
              className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors border border-indigo-100 flex items-center gap-2 text-sm font-semibold"
            >
              <FileDown size={18} /> PDF/Print
            </button>
          </div>
        </div>

        <section className="mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <CheckCircle2 size={20} className="text-green-500" /> Key Concepts
          </h3>
          <div className="flex flex-wrap gap-2">
            {data.keyConcepts.map((concept, i) => (
              <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium border border-indigo-100">
                {concept}
              </span>
            ))}
          </div>
        </section>

        <section className="prose prose-indigo max-w-none mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Content Breakdown</h3>
          <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
            {data.detailedSummary}
          </div>
        </section>

        <section className="bg-gray-50 p-6 rounded-xl border-l-4 border-indigo-500">
          <h3 className="text-sm font-bold text-indigo-600 uppercase tracking-wider mb-2">Conclusion</h3>
          <p className="text-gray-700 italic">"{data.conclusion}"</p>
        </section>
      </div>
    </div>
  );
};

export default SummarySection;
