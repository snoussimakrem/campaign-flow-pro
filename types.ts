
export enum Industry {
  ECOMMERCE = 'ecommerce',
  B2B_SAAS = 'b2bSaaS',
  HEALTHCARE = 'healthcare',
  FINTECH = 'fintech',
  OTHER = 'other'
}

export interface CampaignConfig {
  productName: string;
  description: string;
  industry: Industry;
  budget: string;
  timeline: string;
  targetAudience: string;
  additionalNotes?: string;
}

export interface CampaignStrategy {
  metadata: {
    campaignName: string;
    tagline: string;
    qualityScore: number;
    campaignId: string;
  };
  core: {
    valueProposition: string;
    primaryObjective: string;
    secondaryObjectives: string[];
    brandArchetype: string;
  };
  marketContext: {
    trends: string[];
    competitorGaps: string[];
    seasonalOpportunity: string;
  };
  audience: {
    personas: Array<{
      name: string;
      demographics: string;
      psychographics: string[];
      painPoints: string[];
    }>;
  };
  messaging: {
    primaryMessage: string;
    supportingMessages: string[];
    proofPoints: string[];
  };
  budgetBreakdown: Array<{
    category: string;
    amount: number;
    percentage: number;
  }>;
}

export interface SocialPost {
  platform: string;
  theme: string;
  copy: string;
  hashtags: string[];
  visualIdea: string;
  cta: string;
}

export interface Email {
  subject: string;
  preview: string;
  type: string;
  content: string;
  delay: string;
}

export interface LandingPage {
  hero: {
    headline: string;
    subheadline: string;
    cta: string;
  };
  problemSection: {
    title: string;
    description: string;
  };
  solutionSection: {
    title: string;
    points: string[];
  };
  features: Array<{ title: string; description: string }>;
  socialProof: {
    quote: string;
    author: string;
  };
  faq: Array<{ question: string; answer: string }>;
}

export interface FullCampaignResult {
  strategy: CampaignStrategy;
  socialPosts: SocialPost[];
  emails: Email[];
  landingPage: LandingPage;
}
