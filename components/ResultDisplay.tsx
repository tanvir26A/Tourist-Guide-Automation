import React, { useState } from 'react';
import { GuideData } from '../types';
import { generatePDF, formatReportToString } from '../utils/pdfGenerator';

interface ResultDisplayProps {
  data: GuideData;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      const textFormat = formatReportToString(data);
      await navigator.clipboard.writeText(textFormat);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleDownload = () => {
    generatePDF(data);
    setCopied(true); // Reuse copied state for visual feedback
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 pb-12 relative z-10">
      
      {/* Sticky Header with Actions */}
      <div className="sticky top-4 z-20 bg-white/95 backdrop-blur-xl shadow-lg border border-white/20 px-6 py-4 rounded-2xl flex justify-between items-center animate-fade-in-down">
        <h2 className="text-xl font-bold text-blue-950 flex items-center gap-2">
          <span className="text-3xl filter drop-shadow-sm">{data.emoji}</span> 
          <span className="hidden sm:inline">Guide to <span className="text-sky-600">{data.country}</span></span>
          <span className="sm:hidden">{data.country}</span>
        </h2>
        <div className="flex gap-3">
           <button
            onClick={handleCopy}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all shadow-sm ${
              copied 
                ? 'bg-green-50 text-green-700 border border-green-200' 
                : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-white hover:text-blue-900'
            }`}
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-900 text-white rounded-xl text-sm font-bold hover:bg-sky-600 transition-all shadow-lg hover:shadow-sky-500/30 transform hover:-translate-y-0.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download PDF
          </button>
        </div>
      </div>

      {/* 1. History Section */}
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 overflow-hidden group">
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 px-8 py-6 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-2">
             <svg className="w-32 h-32 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
           </div>
           <h3 className="text-2xl font-bold text-white flex items-center gap-3 relative z-10">
             <span>📜</span> {data.history.title}
           </h3>
        </div>
        <div className="p-8 space-y-4 text-slate-700 leading-relaxed text-lg font-light">
          {data.history.content.map((paragraph, idx) => (
            <p key={idx} className="first-letter:text-4xl first-letter:font-bold first-letter:text-blue-900 first-letter:float-left first-letter:mr-2 first-letter:leading-none">{paragraph}</p>
          ))}
        </div>
      </div>

      {/* Grid: Language & Quick Facts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 2. Quick Facts (Takes up 1 column) */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg border border-white/50 h-full flex flex-col">
           <div className="bg-sky-50 px-6 py-5 border-b border-sky-100 rounded-t-3xl">
            <h3 className="text-xl font-bold text-blue-900 flex items-center gap-2">
              <span>ℹ️</span> Quick Facts
            </h3>
          </div>
          <div className="p-6 flex-grow">
            <ul className="space-y-4">
              {Object.entries(data.quickFacts).map(([key, value]) => (
                <li key={key} className="flex flex-col border-b border-slate-100 last:border-0 pb-3 last:pb-0">
                  <span className="text-xs uppercase tracking-wider font-bold text-sky-600 mb-1">{key}</span>
                  <span className="text-slate-800 font-medium text-lg">{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3. Language Table (Takes up 2 columns) */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg border border-white/50 lg:col-span-2 overflow-hidden flex flex-col">
          <div className="bg-slate-50 px-6 py-5 border-b border-slate-200">
            <h3 className="text-xl font-bold text-blue-900 flex items-center gap-2">
              <span>🗣️</span> {data.languageGuide.title}
            </h3>
          </div>
          <div className="overflow-x-auto flex-grow">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-100 text-blue-900 uppercase font-bold text-xs">
                <tr>
                  <th className="px-6 py-4 rounded-tl-lg">English</th>
                  <th className="px-6 py-4">Native</th>
                  <th className="px-6 py-4 rounded-tr-lg">Pronunciation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.languageGuide.greetings.map((item, idx) => (
                  <tr key={idx} className="hover:bg-sky-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-800">{item.english}</td>
                    <td className="px-6 py-4 text-sky-600 font-bold font-mono text-base">{item.native}</td>
                    <td className="px-6 py-4 italic text-slate-500 font-light">{item.pronunciation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 4. Phrases Section */}
      <div className="bg-gradient-to-br from-blue-900 to-slate-900 rounded-3xl shadow-2xl overflow-hidden text-white relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-400 to-blue-600"></div>
        <div className="px-8 py-8 border-b border-white/10 bg-white/5 backdrop-blur-sm">
           <h3 className="text-2xl font-bold text-white flex items-center gap-3">
             <span>💬</span> {data.phrases.title}
           </h3>
        </div>
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.phrases.items.map((phrase, idx) => (
            <div key={idx} className="bg-white/10 rounded-2xl p-5 border border-white/10 hover:bg-white/20 transition-all hover:scale-[1.02] duration-300">
              <p className="text-xs uppercase font-bold text-sky-300 mb-2">{phrase.english}</p>
              <p className="text-xl font-bold text-white mb-2">{phrase.native}</p>
              <p className="text-sm text-gray-300 italic opacity-80">"{phrase.pronunciation}"</p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Fun Facts Grid */}
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 overflow-hidden">
        <div className="bg-yellow-50 px-8 py-6 border-b border-yellow-100">
          <h3 className="text-2xl font-bold flex items-center gap-3 text-yellow-700">
             <span>💡</span> {data.funFacts.title}
           </h3>
        </div>
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {data.funFacts.items.map((fact, idx) => (
            <div key={idx} className="flex gap-4 group">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-yellow-100 text-yellow-700 flex items-center justify-center font-bold text-lg mt-1 group-hover:bg-yellow-400 group-hover:text-white transition-colors shadow-sm">
                {idx + 1}
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-900 transition-colors">{fact.title}</h4>
                <p className="text-slate-600 leading-relaxed text-sm">{fact.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default ResultDisplay;