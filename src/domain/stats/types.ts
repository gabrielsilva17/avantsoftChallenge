export type DailySalesData = {
  date: string;
  total: number;
};

export type ClientStats = {
  clientId: string;
  clientName: string;
  totalVolume: number;
  averageTicket: number;
  purchaseFrequency: number;
};

export type StatsHighlights = {
  highestVolume: ClientStats;
  highestAverageTicket: ClientStats;
  highestFrequency: ClientStats;
};

export type DailyTotal = {
  date: string;
  total: number;
};