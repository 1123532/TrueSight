import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import OpenAI from "openai";
import { randomUUID } from "crypto";
import { profileInputSchema } from "@shared/schema";
import type { DeepfakeAnalysis, ProfileAnalysis, ProfileInput } from "@shared/schema";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Deepfake Analysis endpoint
  app.post("/api/analyze-deepfake", async (req, res) => {
    try {
      const { imageData } = req.body;
      
      if (!imageData || typeof imageData !== "string") {
        return res.status(400).json({ error: "Image data is required" });
      }

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: `You are an expert image forensics analyst specializing in detecting AI-generated images and deepfakes. Analyze images for signs of artificial generation or manipulation.

Respond ONLY with valid JSON in exactly this format:
{
  "verdict": "real" | "ai_generated" | "uncertain",
  "confidenceScore": number (0-100),
  "analysisDetails": {
    "artifactsDetected": string[],
    "consistencyScore": number (0-100),
    "lightingAnalysis": string,
    "textureAnalysis": string,
    "facialFeatures": string (optional, only if face present)
  }
}

Key indicators to analyze:
- Unnatural lighting or shadows
- Texture inconsistencies (skin, hair, fabric)
- Symmetry anomalies in faces
- Background distortions or blending issues
- Unusual artifacts around edges
- Repetitive patterns typical of AI generation
- Unrealistic details or impossible physics`
          },
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Analyze this image and determine if it's real or AI-generated. Provide a detailed forensic analysis."
              },
              {
                type: "image_url",
                image_url: {
                  url: imageData,
                  detail: "high"
                }
              }
            ]
          }
        ],
        max_tokens: 1000,
      });

      const content = response.choices[0]?.message?.content || "{}";
      
      let analysisResult;
      try {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        analysisResult = JSON.parse(jsonMatch ? jsonMatch[0] : content);
      } catch {
        analysisResult = {
          verdict: "uncertain",
          confidenceScore: 50,
          analysisDetails: {
            artifactsDetected: [],
            consistencyScore: 50,
            lightingAnalysis: "Unable to complete analysis",
            textureAnalysis: "Unable to complete analysis",
          }
        };
      }

      const analysis: DeepfakeAnalysis = {
        id: randomUUID(),
        imageData: imageData.substring(0, 200) + "...",
        verdict: analysisResult.verdict || "uncertain",
        confidenceScore: analysisResult.confidenceScore || 50,
        analysisDetails: {
          artifactsDetected: analysisResult.analysisDetails?.artifactsDetected || [],
          consistencyScore: analysisResult.analysisDetails?.consistencyScore || 50,
          lightingAnalysis: analysisResult.analysisDetails?.lightingAnalysis || "Analysis not available",
          textureAnalysis: analysisResult.analysisDetails?.textureAnalysis || "Analysis not available",
          facialFeatures: analysisResult.analysisDetails?.facialFeatures,
        },
        timestamp: new Date().toISOString(),
      };

      await storage.addDeepfakeAnalysis({
        ...analysis,
        imageData: imageData.substring(0, 500),
      });

      res.json(analysis);
    } catch (error) {
      console.error("Deepfake analysis error:", error);
      res.status(500).json({ error: "Failed to analyze image" });
    }
  });

  // Profile Analysis endpoint
  app.post("/api/analyze-profile", async (req, res) => {
    try {
      const parseResult = profileInputSchema.safeParse(req.body);
      
      if (!parseResult.success) {
        return res.status(400).json({ error: "Invalid profile data", details: parseResult.error.errors });
      }

      const input: ProfileInput = parseResult.data;

      const profileSummary = `
Platform: ${input.platform}
Username: @${input.username}
${input.followerCount ? `Followers: ${input.followerCount.toLocaleString()}` : ""}
${input.followingCount ? `Following: ${input.followingCount.toLocaleString()}` : ""}
${input.postCount ? `Posts: ${input.postCount}` : ""}
${input.accountCreationDate ? `Account Created: ${input.accountCreationDate}` : ""}
${input.hasProfilePicture !== undefined ? `Has Profile Picture: ${input.hasProfilePicture}` : ""}
${input.isVerified !== undefined ? `Verified Account: ${input.isVerified}` : ""}
${input.bio ? `Bio: ${input.bio}` : ""}
`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: `You are a social media fraud detection expert. Analyze the provided social media profile information (Platform and Username) to determine if the account is likely real or fake. 
            
            Since you only have the username and platform, use your knowledge of common patterns for that platform and username style. If you are able to infer or have information about this profile, use it. Otherwise, perform a heuristic analysis based on the username structure and platform conventions.
            
            Respond ONLY with valid JSON in exactly this format:
            {
              "overallRiskScore": number (0-100, higher = more likely fake),
              "verdict": "likely_real" | "suspicious" | "likely_fake",
              "analysis": {
                "followerAnalysis": {
                  "score": number (0-100, risk score),
                  "ratio": number (followers/following ratio, provide estimate if unknown),
                  "findings": string[],
                  "riskLevel": "low" | "medium" | "high"
                },
                "postFrequencyAnalysis": {
                  "score": number (0-100, risk score),
                  "findings": string[],
                  "riskLevel": "low" | "medium" | "high"
                },
                "engagementAnalysis": {
                  "score": number (0-100, risk score),
                  "findings": string[],
                  "riskLevel": "low" | "medium" | "high"
                },
                "accountAgeAnalysis": {
                  "score": number (0-100, risk score),
                  "findings": string[],
                  "riskLevel": "low" | "medium" | "high"
                },
                "usernameAnalysis": {
                  "score": number (0-100, risk score),
                  "findings": string[],
                  "riskLevel": "low" | "medium" | "high"
                }
              },
              "recommendations": string[]
            }`
          },
          {
            role: "user",
            content: `Analyze this social media profile for authenticity:\n\n${profileSummary}`
          }
        ],
        max_tokens: 1500,
      });

      const content = response.choices[0]?.message?.content || "{}";
      
      let analysisResult;
      try {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        analysisResult = JSON.parse(jsonMatch ? jsonMatch[0] : content);
      } catch {
        const followerRatio = (input.followingCount ?? 0) > 0 
          ? (input.followerCount ?? 0) / (input.followingCount ?? 1)
          : (input.followerCount ?? 0);
        
        analysisResult = {
          overallRiskScore: 50,
          verdict: "suspicious",
          analysis: {
            followerAnalysis: {
              score: 50,
              ratio: followerRatio,
              findings: ["Unable to complete detailed analysis"],
              riskLevel: "medium"
            },
            postFrequencyAnalysis: {
              score: 50,
              findings: ["Unable to complete detailed analysis"],
              riskLevel: "medium"
            },
            engagementAnalysis: {
              score: 50,
              findings: ["Unable to complete detailed analysis"],
              riskLevel: "medium"
            },
            accountAgeAnalysis: {
              score: 50,
              findings: ["Unable to complete detailed analysis"],
              riskLevel: "medium"
            },
            usernameAnalysis: {
              score: 50,
              findings: ["Unable to complete detailed analysis"],
              riskLevel: "medium"
            }
          },
          recommendations: ["Manual review recommended"]
        };
      }

      const followerRatio = (input.followingCount ?? 0) > 0 
        ? (input.followerCount ?? 0) / (input.followingCount ?? 1)
        : (input.followerCount ?? 0);

      const analysis: ProfileAnalysis = {
        id: randomUUID(),
        input,
        overallRiskScore: analysisResult.overallRiskScore || 50,
        verdict: analysisResult.verdict || "suspicious",
        analysis: {
          followerAnalysis: {
            score: analysisResult.analysis?.followerAnalysis?.score || 50,
            ratio: analysisResult.analysis?.followerAnalysis?.ratio || followerRatio,
            findings: analysisResult.analysis?.followerAnalysis?.findings || [],
            riskLevel: analysisResult.analysis?.followerAnalysis?.riskLevel || "medium",
          },
          postFrequencyAnalysis: {
            score: analysisResult.analysis?.postFrequencyAnalysis?.score || 50,
            averagePostsPerWeek: analysisResult.analysis?.postFrequencyAnalysis?.averagePostsPerWeek,
            findings: analysisResult.analysis?.postFrequencyAnalysis?.findings || [],
            riskLevel: analysisResult.analysis?.postFrequencyAnalysis?.riskLevel || "medium",
          },
          engagementAnalysis: {
            score: analysisResult.analysis?.engagementAnalysis?.score || 50,
            engagementRate: analysisResult.analysis?.engagementAnalysis?.engagementRate,
            findings: analysisResult.analysis?.engagementAnalysis?.findings || [],
            riskLevel: analysisResult.analysis?.engagementAnalysis?.riskLevel || "medium",
          },
          accountAgeAnalysis: {
            score: analysisResult.analysis?.accountAgeAnalysis?.score || 50,
            accountAgeDays: analysisResult.analysis?.accountAgeAnalysis?.accountAgeDays,
            findings: analysisResult.analysis?.accountAgeAnalysis?.findings || [],
            riskLevel: analysisResult.analysis?.accountAgeAnalysis?.riskLevel || "medium",
          },
          usernameAnalysis: {
            score: analysisResult.analysis?.usernameAnalysis?.score || 50,
            findings: analysisResult.analysis?.usernameAnalysis?.findings || [],
            riskLevel: analysisResult.analysis?.usernameAnalysis?.riskLevel || "medium",
          },
        },
        recommendations: analysisResult.recommendations || [],
        timestamp: new Date().toISOString(),
      };

      await storage.addProfileAnalysis(analysis);

      res.json(analysis);
    } catch (error) {
      console.error("Profile analysis error:", error);
      res.status(500).json({ error: "Failed to analyze profile" });
    }
  });

  // History endpoint
  app.get("/api/history", async (req, res) => {
    try {
      const history = await storage.getHistory();
      res.json(history);
    } catch (error) {
      console.error("History fetch error:", error);
      res.status(500).json({ error: "Failed to fetch history" });
    }
  });

  return httpServer;
}
