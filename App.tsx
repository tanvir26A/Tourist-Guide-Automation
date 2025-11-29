import React, { useState } from 'react';
import CountryInput from './components/CountryInput';
import ResultDisplay from './components/ResultDisplay';
import { generateCountryReport } from './services/geminiService';
import { GuideData } from './types';

// Step 2 logic: Normalize mapping
const ABBREVIATION_MAP: Record<string, string> = {
  'usa': 'United States',
  'u.s.': 'United States',
  'us': 'United States',
  'uk': 'United Kingdom',
  'uae': 'United Arab Emirates',
  'ksa': 'Saudi Arabia',
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reportData, setReportData] = useState<GuideData | null>(null);

  const handleSearch = async (rawInput: string) => {
    setLoading(true);
    setError(null);
    setReportData(null);

    try {
      // Step 2: Normalize
      let normalized = rawInput.trim().toLowerCase();
      if (ABBREVIATION_MAP[normalized]) {
        normalized = ABBREVIATION_MAP[normalized];
      }
      
      // Convert to Title Case for display/prompting
      const titleCaseCountry = normalized
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      
      // Steps 3-8: Handled by Generative AI
      const data = await generateCountryReport(titleCaseCountry);
      setReportData(data);
      
    } catch (err) {
      setError("Failed to generate guide. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Construct map URL if reportData exists
  // We use mapsicon raw SVG.
  const mapBackgroundUrl = reportData?.isoCode 
    ? `https://raw.githubusercontent.com/djaiss/mapsicon/master/all/${reportData.isoCode.toLowerCase()}/vector.svg`
    : null;

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden font-sans">
      
      {/* Background Watermark Map */}
      {mapBackgroundUrl && (
        <div 
          className="fixed inset-0 z-0 pointer-events-none transition-all duration-1000 ease-in-out"
          style={{
            backgroundImage: `url(${mapBackgroundUrl})`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center center',
            backgroundSize: '85%', 
            // Filter to turn the black SVG into Insignia Blue (#1e3a8a approx)
            // Increased opacity to 0.25 for better visibility as requested
            filter: 'invert(19%) sepia(48%) saturate(2586%) hue-rotate(204deg) brightness(91%) contrast(98%)',
            opacity: 0.25
          }}
        />
      )}

      {/* Top Navigation / Logo Area */}
      <nav className="w-full bg-white border-b border-gray-100 shadow-sm relative z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
           {/* Left Side: App Name */}
           <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg transform rotate-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
             </div>
             <span className="text-xl font-bold text-blue-950 tracking-tight">Travel Guide Bot</span>
           </div>

           {/* Company Logo Section - Top Right */}
           <div className="flex items-center gap-4">
              {/* Logo Image - Make sure to name your image file 'insignia_logo.png' */}
              <img 
                src="insignia_logo.png" 
                alt="Insignia Tours and Travel" 
                className="h-20 w-auto object-contain"
                onError={(e) => {
                  // Fallback if image is missing
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerHTML += '<span class="text-blue-900 font-bold">Insignia Logo</span>';
                }}
              />
           </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8 relative z-10">
        {!reportData && (
          <div className="text-center mb-16 animate-fade-in-up">
            <h1 className="text-5xl font-extrabold text-blue-950 tracking-tight mb-6">
              Discover the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-800 to-sky-400">World</span>
            </h1>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Enter a country name below to generate a professional, comprehensive travel guide tailored just for your clients.
            </p>
          </div>
        )}

        <CountryInput onSearch={handleSearch} isLoading={loading} />

        {error && (
          <div className="max-w-xl mx-auto mb-8 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-lg shadow-sm">
            <div className="flex items-center gap-2">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
               <span className="font-bold">Error</span>
            </div>
            <p className="mt-1 ml-7">{error}</p>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-20 space-y-6">
            <div className="relative">
               <div className="w-16 h-16 border-4 border-slate-200 rounded-full"></div>
               <div className="w-16 h-16 border-4 border-sky-500 rounded-full border-t-transparent animate-spin absolute top-0 left-0 shadow-lg"></div>
            </div>
            <p className="text-blue-900 font-semibold text-lg animate-pulse">Curating your custom travel experience...</p>
          </div>
        )}

        {reportData && !loading && (
          <div className="animate-fade-in-up">
            <ResultDisplay data={reportData} />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;