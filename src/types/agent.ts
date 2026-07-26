export type AgentRole = 'ARCHITECT' | 'CODER' | 'QA_REVIEWER' | 'SELF_HEALER';

export type StepStatus = 'idle' | 'running' | 'success' | 'warning' | 'error';

export interface AgentStep {
  id: string;
  role: AgentRole;
  title: string;
  detail: string;
  status: StepStatus;
  timestamp: string;
  codeSnippet?: string;
  diffSummary?: string;
  trustScoreDelta?: number;
}

export interface CodeFile {
  path: string;
  name: string;
  language: string;
  content: string;
  diffOriginal?: string;
  diffModified?: string;
  hasDiff?: boolean;
  status: 'created' | 'modified' | 'verified';
}

export interface EvalMetric {
  technicalScore: number;
  securityScore: number;
  accessibilityScore: number;
  reliabilityScore: number;
  overallScore: number;
  passedRules: number;
  totalRules: number;
}

export interface ProjectBlueprint {
  id: string;
  title: string;
  category: string;
  description: string;
  promptText: string;
  previewImage: string;
  tags: string[];
}

export interface MultimodalInput {
  wireframeUrl?: string;
  wireframeName?: string;
  voiceText?: string;
  selectedBlueprintId?: string;
  userPrompt: string;
  framework: 'react-vite' | 'nextjs-app' | 'node-express';
}

export interface SelfHealingLog {
  id: string;
  timestamp: string;
  stage: string;
  errorDetected: string;
  rootCause: string;
  agentPatchApplied: string;
  verificationStatus: 'PASS' | 'HEALED' | 'RETRYING';
}
