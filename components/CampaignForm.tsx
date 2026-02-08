
import React, { useState } from 'react';
import { Industry, CampaignConfig } from '../types';

interface Props {
  onSubmit: (config: CampaignConfig) => void;
  isLoading: boolean;
}

const CampaignForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [form, setForm] = useState<CampaignConfig>({
    productName: '',
    description: '',
    industry: Industry.ECOMMERCE,
    budget: '$5,000',
    timeline: '8 weeks',
    targetAudience: '',
    additionalNotes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  const inputClasses = "w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all";

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-2xl">
      <div className="space-y-2">
        <h2 className="text-2xl font-display font-bold text-white">Campaign Blueprint</h2>
        <p className="text-slate-400">Tell us about your product, and our AI will architect your complete marketing engine.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-300">Product Name</label>
          <input 
            required
            className={inputClasses}
            value={form.productName}
            onChange={e => setForm({...form, productName: e.target.value})}
            placeholder="e.g. EcoStyle Wear"
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-300">Industry</label>
          <select 
            className={inputClasses}
            value={form.industry}
            onChange={e => setForm({...form, industry: e.target.value as Industry})}
          >
            {Object.values(Industry).map(i => (
              <option key={i} value={i}>{i.toUpperCase()}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-slate-300">Product Description</label>
        <textarea 
          required
          rows={3}
          className={inputClasses}
          value={form.description}
          onChange={e => setForm({...form, description: e.target.value})}
          placeholder="What makes your product special? What problem does it solve?"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-300">Budget</label>
          <input 
            className={inputClasses}
            value={form.budget}
            onChange={e => setForm({...form, budget: e.target.value})}
            placeholder="e.g. $10,000"
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-300">Timeline</label>
          <input 
            className={inputClasses}
            value={form.timeline}
            onChange={e => setForm({...form, timeline: e.target.value})}
            placeholder="e.g. 3 months"
          />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-slate-300">Target Audience</label>
        <input 
          required
          className={inputClasses}
          value={form.targetAudience}
          onChange={e => setForm({...form, targetAudience: e.target.value})}
          placeholder="Describe your ideal customer..."
        />
      </div>

      <button 
        type="submit"
        disabled={isLoading}
        className={`w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 transform transition-all active:scale-[0.98] ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {isLoading ? (
          <div className="flex items-center justify-center space-x-2">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Architecting Strategy...</span>
          </div>
        ) : 'Launch AI Campaign Engine'}
      </button>
    </form>
  );
};

export default CampaignForm;
