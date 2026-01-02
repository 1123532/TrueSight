import type { DeepfakeAnalysis, ProfileAnalysis, AnalysisHistory } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  addDeepfakeAnalysis(analysis: DeepfakeAnalysis): Promise<DeepfakeAnalysis>;
  addProfileAnalysis(analysis: ProfileAnalysis): Promise<ProfileAnalysis>;
  getHistory(): Promise<AnalysisHistory>;
}

export class MemStorage implements IStorage {
  private deepfakeAnalyses: DeepfakeAnalysis[];
  private profileAnalyses: ProfileAnalysis[];

  constructor() {
    this.deepfakeAnalyses = [];
    this.profileAnalyses = [];
  }

  async addDeepfakeAnalysis(analysis: DeepfakeAnalysis): Promise<DeepfakeAnalysis> {
    this.deepfakeAnalyses.unshift(analysis);
    if (this.deepfakeAnalyses.length > 50) {
      this.deepfakeAnalyses.pop();
    }
    return analysis;
  }

  async addProfileAnalysis(analysis: ProfileAnalysis): Promise<ProfileAnalysis> {
    this.profileAnalyses.unshift(analysis);
    if (this.profileAnalyses.length > 50) {
      this.profileAnalyses.pop();
    }
    return analysis;
  }

  async getHistory(): Promise<AnalysisHistory> {
    return {
      deepfakeAnalyses: this.deepfakeAnalyses.slice(0, 20),
      profileAnalyses: this.profileAnalyses.slice(0, 20),
    };
  }
}

export const storage = new MemStorage();
