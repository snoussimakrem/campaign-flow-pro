
import React, { useState } from 'react';
import CampaignForm from './components/CampaignForm';
import Dashboard from './components/Dashboard';
import { CampaignConfig, FullCampaignResult } from './types';
import { generateCompleteCampaign } from './services/geminiService';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<FullCampaignResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (config: CampaignConfig) => {
    setIsLoading(true);
    setError(null);
    try {
      const campaign = await generateCompleteCampaign(config);
      setResult(campaign);
    } catch (err: any) {
      console.error(err);
      setError("Architecting failed. Please ensure your API key is configured and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20 px-4 pt-12">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute top-[40%] -right-[10%] w-[30%] h-[30%] bg-emerald-900/10 blur-[100px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-bold tracking-wide">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            POWERED BY GEMINI 3 FLASH
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-black text-white tracking-tight">
            CampaignFlow <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Pro</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
            The world's first unified marketing architect. Generate full-funnel strategies and assets in seconds.
          </p>
        </header>

        <main className="space-y-16">
          {!result ? (
            <CampaignForm onSubmit={handleGenerate} isLoading={isLoading} />
          ) : (
            <div className="space-y-8">
              <div className="flex justify-center">
                <button 
                  onClick={() => setResult(null)}
                  className="px-6 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-full text-sm font-bold flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  New Campaign
                </button>
              </div>
              <Dashboard data={result} />
            </div>
          )}

          {error && (
            <div className="max-w-2xl mx-auto p-4 bg-red-900/20 border border-red-900/50 rounded-xl text-red-400 text-center font-medium">
              {error}
            </div>
          )}
        </main>

        <footer className="mt-20 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} CampaignFlow Pro Engine. Built for High-Performance Teams.
        </footer>
      </div>
    </div>
  );
};

export default App;
