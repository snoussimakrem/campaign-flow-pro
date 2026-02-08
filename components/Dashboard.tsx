
import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { FullCampaignResult } from '../types';

interface Props {
  data: FullCampaignResult;
}

const Dashboard: React.FC<Props> = ({ data }) => {
  const [activeTab, setActiveTab] = useState<'strategy' | 'social' | 'web'>('strategy');
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const metadata = data.strategy?.metadata || { campaignName: 'Campaign', tagline: '', qualityScore: 0, campaignId: '0' };
  const core = data.strategy?.core || { valueProposition: '', primaryObjective: '', secondaryObjectives: [], brandArchetype: '' };
  const market = data.strategy?.marketContext || { trends: [], competitorGaps: [], seasonalOpportunity: '' };
  const audience = data.strategy?.audience || { personas: [] };
  const budgetBreakdown = data.strategy?.budgetBreakdown || [];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Summary */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display font-black text-white mb-2">{metadata.campaignName}</h1>
          <p className="text-xl text-blue-400 font-medium italic">"{metadata.tagline}"</p>
          <div className="flex items-center gap-4 mt-6">
            <div className="px-4 py-2 bg-slate-800 rounded-full text-sm font-semibold text-slate-300">
              ID: {metadata.campaignId}
            </div>
            <div className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-sm font-bold text-blue-400">
              Quality Score: {metadata.qualityScore}/100
            </div>
          </div>
        </div>
        <div className="h-32 w-32 md:h-48 md:w-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={budgetBreakdown}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={5}
                dataKey="amount"
              >
                {budgetBreakdown.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex justify-center border-b border-slate-800">
        <div className="flex gap-8">
          {(['strategy', 'social', 'web'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all relative ${
                activeTab === tab ? 'text-blue-400' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {tab === 'strategy' ? '1. Marketing Strategy' : tab === 'social' ? '2. Social Suite' : '3. Web Architect'}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-500 rounded-t-full"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content Pillar: Strategy */}
      {activeTab === 'strategy' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in slide-in-from-right-4 duration-500">
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span>
                The Core Proposition
              </h3>
              <div className="space-y-6">
                <div>
                  <label className="text-xs uppercase tracking-widest text-slate-500 font-black">Value Proposition</label>
                  <p className="text-xl text-slate-200 mt-2 leading-relaxed font-medium">{core.valueProposition}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-slate-500 font-black">Primary Objective</label>
                    <p className="text-slate-300 mt-1">{core.primaryObjective}</p>
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-slate-500 font-black">Brand Archetype</label>
                    <p className="text-slate-300 mt-1">{core.brandArchetype}</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-purple-500 rounded-full"></span>
                Market & Opportunity
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="text-xs uppercase tracking-widest text-slate-500 font-black mb-3 block">Top Trends</label>
                  <ul className="space-y-2">
                    {market.trends.map((t, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate-300">
                        <span className="text-purple-400">●</span> {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-slate-500 font-black mb-3 block">Competitor Vulnerabilities</label>
                  <ul className="space-y-2">
                    {market.competitorGaps.map((g, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate-300">
                        <span className="text-red-400">▼</span> {g}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-emerald-500 rounded-full"></span>
                User Personas
              </h3>
              <div className="space-y-4">
                {audience.personas.map((p, idx) => (
                  <div key={idx} className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                    <div className="font-bold text-white text-lg">{p.name}</div>
                    <div className="text-xs text-blue-400 font-bold mb-2">{p.demographics}</div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {p.painPoints.map((pp, i) => (
                        <span key={i} className="px-2 py-0.5 bg-red-900/20 text-red-300 text-[10px] rounded border border-red-900/30">{pp}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* Content Pillar: Social */}
      {activeTab === 'social' && (
        <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.socialPosts.map((post, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
                <div className="p-4 border-b border-slate-800 bg-slate-800/20 flex justify-between items-center">
                  <span className="text-xs font-black uppercase text-blue-400">{post.platform}</span>
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                </div>
                <div className="p-5 flex-1 space-y-4">
                  <div className="bg-slate-800 rounded-lg p-3 text-[10px] text-slate-400 uppercase font-bold tracking-tighter">
                    VISUAL: {post.visualIdea}
                  </div>
                  <p className="text-slate-200 text-sm leading-relaxed">"{post.copy}"</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {post.hashtags.map((h, i) => (
                      <span key={i} className="text-xs text-blue-500 hover:underline cursor-pointer">#{h}</span>
                    ))}
                  </div>
                </div>
                <div className="p-4 bg-slate-800/10 border-t border-slate-800">
                  <button className="w-full py-2 bg-slate-800 text-white rounded-lg text-xs font-bold hover:bg-slate-700 transition-colors uppercase">
                    Copy for {post.platform}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-white mb-6">Nurture Email Sequence</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {data.emails.map((email, idx) => (
                <div key={idx} className="space-y-4 relative">
                  {idx < 2 && (
                    <div className="hidden md:block absolute -right-4 top-1/2 transform -translate-y-1/2 text-slate-700 text-2xl">→</div>
                  )}
                  <div className="p-6 bg-slate-800/40 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all group">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-xs font-black text-blue-500">{email.delay}</span>
                      <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] rounded uppercase font-bold">{email.type}</span>
                    </div>
                    <h4 className="font-bold text-slate-100 group-hover:text-blue-400 transition-colors mb-2">{email.subject}</h4>
                    <p className="text-xs text-slate-500 italic mb-4">Preview: {email.preview}</p>
                    <div className="text-sm text-slate-400 line-clamp-6 leading-relaxed whitespace-pre-wrap">{email.content}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Content Pillar: Web (Landing Page) */}
      {activeTab === 'web' && (
        <div className="space-y-12 animate-in slide-in-from-right-4 duration-500">
          <div className="bg-white text-slate-900 rounded-[3rem] shadow-2xl overflow-hidden border-[12px] border-slate-100">
            {/* Nav Bar Mockup */}
            <div className="px-12 py-6 border-b border-slate-100 flex justify-between items-center">
              <div className="font-display font-black text-2xl text-slate-900">{metadata.campaignName.split(' ')[0]}</div>
              <div className="hidden md:flex gap-8 text-sm font-bold text-slate-500">
                <span>Problem</span>
                <span>Solution</span>
                <span>Features</span>
                <span>FAQ</span>
              </div>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-bold">Get Started</button>
            </div>

            {/* Hero Section */}
            <section className="px-12 py-24 text-center max-w-5xl mx-auto space-y-8">
              <h2 className="text-6xl md:text-8xl font-display font-black leading-[1.1] tracking-tighter text-slate-900">
                {data.landingPage.hero.headline}
              </h2>
              <p className="text-2xl text-slate-600 font-medium max-w-3xl mx-auto">
                {data.landingPage.hero.subheadline}
              </p>
              <div className="pt-8">
                <button className="bg-blue-600 text-white px-10 py-5 rounded-full text-xl font-black shadow-2xl shadow-blue-200 hover:scale-105 transition-transform active:scale-95">
                  {data.landingPage.hero.cta}
                </button>
                <p className="mt-4 text-sm text-slate-400 font-medium italic">No credit card required • Join 500+ users</p>
              </div>
            </section>

            {/* Problem/Solution Section */}
            <section className="px-12 py-24 bg-slate-50 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
              <div>
                <span className="text-blue-600 font-black uppercase tracking-widest text-sm">The Challenge</span>
                <h3 className="text-4xl font-display font-black mt-4 mb-6">{data.landingPage.problemSection.title}</h3>
                <p className="text-xl text-slate-600 leading-relaxed">{data.landingPage.problemSection.description}</p>
              </div>
              <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
                <span className="text-emerald-600 font-black uppercase tracking-widest text-sm">Our Solution</span>
                <h3 className="text-3xl font-display font-black mt-4 mb-8">{data.landingPage.solutionSection.title}</h3>
                <ul className="space-y-6">
                  {data.landingPage.solutionSection.points.map((pt, i) => (
                    <li key={i} className="flex gap-4 items-start">
                      <div className="w-6 h-6 rounded-full bg-emerald-500 flex-shrink-0 flex items-center justify-center text-white font-bold text-xs">✓</div>
                      <span className="text-slate-700 font-medium">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Features Grid */}
            <section className="px-12 py-24">
              <div className="text-center mb-16">
                <h3 className="text-4xl font-display font-black">Built for performance.</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {data.landingPage.features.map((f, i) => (
                  <div key={i} className="p-8 rounded-3xl border border-slate-100 hover:border-blue-100 transition-colors group">
                    <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center font-black text-2xl mb-6 group-hover:scale-110 transition-transform">
                      {i + 1}
                    </div>
                    <h4 className="text-xl font-black mb-3 text-slate-900">{f.title}</h4>
                    <p className="text-slate-500 leading-relaxed font-medium">{f.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Social Proof */}
            <section className="px-12 py-24 bg-blue-600 text-white text-center">
              <div className="max-w-4xl mx-auto italic text-4xl font-display font-bold leading-tight">
                "{data.landingPage.socialProof.quote}"
              </div>
              <div className="mt-8 font-black uppercase tracking-widest text-sm opacity-80">
                — {data.landingPage.socialProof.author}
              </div>
            </section>

            {/* FAQ */}
            <section className="px-12 py-24 max-w-4xl mx-auto">
              <h3 className="text-4xl font-display font-black text-center mb-16 text-slate-900">Questions? We have answers.</h3>
              <div className="space-y-6">
                {data.landingPage.faq.map((q, i) => (
                  <div key={i} className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <h4 className="font-black text-lg text-slate-900 mb-2">{q.question}</h4>
                    <p className="text-slate-600 font-medium leading-relaxed">{q.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Footer Mockup */}
            <footer className="px-12 py-12 bg-slate-900 text-slate-500 text-center text-sm font-bold tracking-widest uppercase">
              {metadata.campaignName} • Built with CampaignFlow Pro
            </footer>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
