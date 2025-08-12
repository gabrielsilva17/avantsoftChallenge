import { api } from '@/services/api';
import type { DailySalesData } from './types';

export async function fetchDailySales(): Promise<DailySalesData[]> {
  const { data } = await api.get('/stats/sales/daily');
  const list = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
  return list
    .map((x: any) => ({ date: String(x?.date ?? ''), total: Number(x?.total ?? NaN) }))
    .filter((x) => !!x.date && Number.isFinite(x.total));
}
