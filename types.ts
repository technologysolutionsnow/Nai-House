
export interface Neighborhood {
  name: string;
  avgRent: number;
  safetyScore: number;
  commuteToCBD: string;
  vibes: string[];
  description: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  sources?: GroundingSource[];
}

export interface MarketTrend {
  month: string;
  price: number;
}
