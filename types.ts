
export interface HistoryEntry {
  id: string;
  timestamp: number;
  change: number;
  reason: string;
}

export interface Student {
  id: string;
  name: string;
  count: number;
  history: HistoryEntry[];
}
