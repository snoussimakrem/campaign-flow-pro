
import { GoogleGenAI, Type } from "@google/genai";
import { CampaignConfig, FullCampaignResult, Industry } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generateCompleteCampaign = async (config: CampaignConfig): Promise<FullCampaignResult> => {
  // Step 1: Generate High-Level Master Strategy
  const strategyResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Act as a world-class CMO and Brand Strategist. Architect a detailed multi-channel marketing engine for:
    Product: ${config.productName}
    Industry: ${config.industry}
    Description: ${config.description}
    Target: ${config.targetAudience}
    Budget: ${config.budget}
    Timeline: ${config.timeline}
    Notes: ${config.additionalNotes || 'N/A'}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          metadata: {
            type: Type.OBJECT,
            properties: {
              campaignName: { type: Type.STRING },
              tagline: { type: Type.STRING },
              qualityScore: { type: Type.NUMBER },
              campaignId: { type: Type.STRING }
            },
            required: ["campaignName", "tagline", "qualityScore", "campaignId"]
          },
          core: {
            type: Type.OBJECT,
            properties: {
              valueProposition: { type: Type.STRING },
              primaryObjective: { type: Type.STRING },
              secondaryObjectives: { type: Type.ARRAY, items: { type: Type.STRING } },
              brandArchetype: { type: Type.STRING }
            },
            required: ["valueProposition", "primaryObjective", "secondaryObjectives", "brandArchetype"]
          },
          marketContext: {
            type: Type.OBJECT,
            properties: {
              trends: { type: Type.ARRAY, items: { type: Type.STRING } },
              competitorGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
              seasonalOpportunity: { type: Type.STRING }
            },
            required: ["trends", "competitorGaps", "seasonalOpportunity"]
          },
          audience: {
            type: Type.OBJECT,
            properties: {
              personas: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    demographics: { type: Type.STRING },
                    psychographics: { type: Type.ARRAY, items: { type: Type.STRING } },
                    painPoints: { type: Type.ARRAY, items: { type: Type.STRING } }
                  },
                  required: ["name", "demographics", "psychographics", "painPoints"]
                }
              }
            },
            required: ["personas"]
          },
          messaging: {
            type: Type.OBJECT,
            properties: {
              primaryMessage: { type: Type.STRING },
              supportingMessages: { type: Type.ARRAY, items: { type: Type.STRING } },
              proofPoints: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["primaryMessage", "supportingMessages", "proofPoints"]
          },
          budgetBreakdown: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING },
                amount: { type: Type.NUMBER },
                percentage: { type: Type.NUMBER }
              },
              required: ["category", "amount", "percentage"]
            }
          }
        },
        required: ["metadata", "core", "marketContext", "audience", "messaging", "budgetBreakdown"]
      }
    }
  });

  const strategy = JSON.parse(strategyResponse.text);

  // Step 2: Generate Channel Assets based on Strategy
  const assetsResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Based on the strategy for "${strategy.metadata.campaignName}", generate specific execution assets:
    1. A SOCIAL SUITE: 4 viral-potential social media posts (Instagram/Reels, LinkedIn, TikTok, X).
    2. AN EMAIL FUNNEL: A 3-part conversion email sequence.
    3. A SALES LANDING PAGE: A complete conversion-optimized structure (Hero, Problem, Solution, Features, FAQ).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          socialPosts: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                platform: { type: Type.STRING },
                theme: { type: Type.STRING },
                copy: { type: Type.STRING },
                hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
                visualIdea: { type: Type.STRING },
                cta: { type: Type.STRING }
              },
              required: ["platform", "theme", "copy", "hashtags", "visualIdea", "cta"]
            }
          },
          emails: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                subject: { type: Type.STRING },
                preview: { type: Type.STRING },
                type: { type: Type.STRING },
                content: { type: Type.STRING },
                delay: { type: Type.STRING }
              },
              required: ["subject", "preview", "type", "content", "delay"]
            }
          },
          landingPage: {
            type: Type.OBJECT,
            properties: {
              hero: {
                type: Type.OBJECT,
                properties: {
                  headline: { type: Type.STRING },
                  subheadline: { type: Type.STRING },
                  cta: { type: Type.STRING }
                },
                required: ["headline", "subheadline", "cta"]
              },
              problemSection: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["title", "description"]
              },
              solutionSection: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  points: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["title", "points"]
              },
              features: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    description: { type: Type.STRING }
                  },
                  required: ["title", "description"]
                }
              },
              socialProof: {
                type: Type.OBJECT,
                properties: {
                  quote: { type: Type.STRING },
                  author: { type: Type.STRING }
                },
                required: ["quote", "author"]
              },
              faq: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    answer: { type: Type.STRING }
                  },
                  required: ["question", "answer"]
                }
              }
            },
            required: ["hero", "problemSection", "solutionSection", "features", "socialProof", "faq"]
          }
        },
        required: ["socialPosts", "emails", "landingPage"]
      }
    }
  });

  const assets = JSON.parse(assetsResponse.text);

  return {
    strategy,
    socialPosts: assets.socialPosts,
    emails: assets.emails,
    landingPage: assets.landingPage
  };
};
