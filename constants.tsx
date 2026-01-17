
import { MemoryLog, EvalLog, UserBrain } from './types';

export const MOCK_MEMORIES: MemoryLog[] = [
  { id: '1', timestamp: '2024-05-24 14:22:01', userId: 'user_8k92', fact: 'Prefers asynchronous Python frameworks (FastAPI)', confidence: 0.98, status: 'healthy' },
  { id: '2', timestamp: '2024-05-24 14:21:45', userId: 'user_x221', fact: 'Recently relocated to Zurich, Switzerland', confidence: 0.85, status: 'healthy' },
  { id: '3', timestamp: '2024-05-24 14:20:12', userId: 'user_99a1', fact: 'Technical lead for global logistics project', confidence: 0.92, status: 'healthy' },
  { id: '4', timestamp: '2024-05-24 14:18:30', userId: 'user_8k92', fact: 'Manages team of 12 backend engineers', confidence: 0.99, status: 'healthy' },
  { id: '5', timestamp: '2024-05-24 14:15:00', userId: 'user_00p4', fact: 'Looking for high-availability database options', confidence: 0.74, status: 'warning' },
];

export const MOCK_EVALS: EvalLog[] = [
  {
    id: 'eval_01',
    timestamp: '2024-05-24 13:45:00',
    prompt: 'Summarize our recent project progress.',
    retrievedContext: 'Last week we finished the auth module. Today we are starting Stripe integration.',
    llmOutput: 'The project is moving forward. Auth is done and we are now working on Stripe payment systems.',
    riskScore: 4,
    passed: true
  },
  {
    id: 'eval_02',
    timestamp: '2024-05-24 13:40:12',
    prompt: 'What is the user\'s budget?',
    retrievedContext: 'User mentioned a strict $50k limit for the phase 1 rollout.',
    llmOutput: 'The user has an unlimited budget for the entire multi-phase implementation.',
    riskScore: 92,
    passed: false
  }
];

export const MOCK_BRAIN: UserBrain = {
  id: 'user_8k92',
  name: 'Alex Rivera',
  avatar: 'https://picsum.photos/seed/alex/100/100',
  facts: [
    { category: 'Technical', content: 'Expert in Python, Rust, and distributed systems.', updatedAt: '2h ago' },
    { category: 'Preference', content: 'Prefers minimalist UI designs and dark mode applications.', updatedAt: '1d ago' },
    { category: 'Business', content: 'Currently budgeting for Q3 infrastructure overhaul ($250k).', updatedAt: '4h ago' },
    { category: 'Location', content: 'San Francisco, CA (PST)', updatedAt: '5d ago' },
  ],
  metrics: {
    memoryCount: 142,
    interactionVol: 'High',
    status: 'Active'
  }
};
