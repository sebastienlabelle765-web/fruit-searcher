export interface AgentMessage {
  id: string;
  type: 'recommendation' | 'alert' | 'insight' | 'task';
  title: string;
  content: string;
  confidence: number;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  timestamp: Date;
  agentId: string;
  actionable?: boolean;
  actions?: AgentAction[];
}

export interface AgentAction {
  id: string;
  label: string;
  type: 'search' | 'navigate' | 'save' | 'external';
  data?: any;
}

export interface Agent {
  id: string;
  name: string;
  type: 'advisor' | 'monitor' | 'analyst' | 'assistant';
  status: 'active' | 'idle' | 'processing';
  description: string;
  lastAction: Date;
  confidence: number;
  color: string;
}

export interface UserContext {
  location?: string;
  preferences: string[];
  searchHistory: string[];
  favorites: string[];
  lastActivity: Date;
  growingExperience: 'beginner' | 'intermediate' | 'expert';
}