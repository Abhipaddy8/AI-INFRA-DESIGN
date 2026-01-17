
export interface MemoryLog {
  id: string;
  timestamp: string;
  userId: string;
  fact: string;
  confidence: number;
  status: 'healthy' | 'error' | 'warning';
}

export interface EvalLog {
  id: string;
  timestamp: string;
  prompt: string;
  retrievedContext: string;
  llmOutput: string;
  riskScore: number;
  passed: boolean;
}

export interface UserBrain {
  id: string;
  name: string;
  avatar: string;
  facts: {
    category: string;
    content: string;
    updatedAt: string;
  }[];
  metrics: {
    memoryCount: number;
    interactionVol: string;
    status: string;
  };
}

export enum NavTab {
  OVERVIEW = 'Overview',
  MEMORY = 'Live Memory',
  BRAIN = 'User Brain',
  EVALS = 'Eval Guard',
  API = 'API Access',
  SETTINGS = 'Settings'
}
