export interface Journal {
  id: string;
  title: string;
  publisher: string;
  impactFactor?: string;
  quartile?: string; // Q1, Q2, etc.
  description: string;
  issn?: string;
  tags: string[];
  website?: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface SearchResult {
  journals: Journal[];
  summary: string; // The AI's textual summary
  groundingSources: GroundingSource[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum SearchState {
  IDLE,
  LOADING,
  SUCCESS,
  ERROR
}