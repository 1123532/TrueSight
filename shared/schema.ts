import { z } from "zod";

// Deepfake Analysis Types
export const deepfakeAnalysisSchema = z.object({
  id: z.string(),
  imageData: z.string(),
  verdict: z.enum(["real", "ai_generated", "uncertain"]),
  confidenceScore: z.number().min(0).max(100),
  analysisDetails: z.object({
    artifactsDetected: z.array(z.string()),
    consistencyScore: z.number(),
    lightingAnalysis: z.string(),
    textureAnalysis: z.string(),
    facialFeatures: z.string().optional(),
  }),
  timestamp: z.string(),
});

export type DeepfakeAnalysis = z.infer<typeof deepfakeAnalysisSchema>;

export const insertDeepfakeAnalysisSchema = deepfakeAnalysisSchema.omit({ id: true, timestamp: true });
export type InsertDeepfakeAnalysis = z.infer<typeof insertDeepfakeAnalysisSchema>;

// Fake Profile Analysis Types
export const platformSchema = z.enum(["instagram", "facebook", "twitter"]);
export type Platform = z.infer<typeof platformSchema>;

export const profileInputSchema = z.object({
  platform: platformSchema,
  username: z.string().min(1),
  followerCount: z.number().min(0).optional(),
  followingCount: z.number().min(0).optional(),
  postCount: z.number().min(0).optional(),
  accountCreationDate: z.string().optional(),
  averageLikesPerPost: z.number().min(0).optional(),
  averageCommentsPerPost: z.number().min(0).optional(),
  bio: z.string().optional(),
  hasProfilePicture: z.boolean().optional(),
  isVerified: z.boolean().optional(),
  postFrequency: z.string().optional(),
  samplePostDates: z.array(z.string()).optional(),
  sampleComments: z.array(z.string()).optional(),
});

export type ProfileInput = z.infer<typeof profileInputSchema>;

export const profileAnalysisSchema = z.object({
  id: z.string(),
  input: profileInputSchema,
  overallRiskScore: z.number().min(0).max(100),
  verdict: z.enum(["likely_real", "suspicious", "likely_fake"]),
  analysis: z.object({
    followerAnalysis: z.object({
      score: z.number(),
      ratio: z.number(),
      findings: z.array(z.string()),
      riskLevel: z.enum(["low", "medium", "high"]),
    }),
    postFrequencyAnalysis: z.object({
      score: z.number(),
      averagePostsPerWeek: z.number().optional(),
      findings: z.array(z.string()),
      riskLevel: z.enum(["low", "medium", "high"]),
    }),
    engagementAnalysis: z.object({
      score: z.number(),
      engagementRate: z.number().optional(),
      findings: z.array(z.string()),
      riskLevel: z.enum(["low", "medium", "high"]),
    }),
    accountAgeAnalysis: z.object({
      score: z.number(),
      accountAgeDays: z.number().optional(),
      findings: z.array(z.string()),
      riskLevel: z.enum(["low", "medium", "high"]),
    }),
    usernameAnalysis: z.object({
      score: z.number(),
      findings: z.array(z.string()),
      riskLevel: z.enum(["low", "medium", "high"]),
    }),
  }),
  recommendations: z.array(z.string()),
  timestamp: z.string(),
});

export type ProfileAnalysis = z.infer<typeof profileAnalysisSchema>;

// Storage types for history
export interface AnalysisHistory {
  deepfakeAnalyses: DeepfakeAnalysis[];
  profileAnalyses: ProfileAnalysis[];
}

// Legacy user types (kept for compatibility)
export const users = {
  id: "",
  username: "",
  password: "",
};

export const insertUserSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = { id: string; username: string; password: string };
