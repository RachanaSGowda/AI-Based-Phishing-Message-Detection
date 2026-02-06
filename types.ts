
export interface AnalysisResult {
  status: 'Safe' | 'Suspicious';
  reason: string;
}

export interface HistoryItem extends AnalysisResult {
  id: string;
  timestamp: number;
  messageContent: string;
}
