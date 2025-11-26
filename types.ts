export enum AppMode {
  BUILDER = 'BUILDER',
  VEO_STUDIO = 'VEO_STUDIO',
  CODE_EXPORT = 'CODE_EXPORT'
}

export interface AgentConfig {
  niche: string;
  tone: string;
  platform: string;
  frequency: string;
  videoLength: string;
}

export interface PipelineStep {
  id: number;
  title: string;
  description: string;
  icon: string;
  agentRole: string;
}

export interface GeneratedPrompt {
  markdown: string;
  timestamp: number;
}

export interface VideoGenerationState {
  isGenerating: boolean;
  progressMessage: string;
  videoUrl: string | null;
  error: string | null;
}
