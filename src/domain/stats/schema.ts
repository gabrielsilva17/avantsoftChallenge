import { z } from 'zod';

export const dailySalesSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  total: z.number().min(0),
});

export const statsHighlightsSchema = z.object({
  highestVolume: z.object({
    clientId: z.string(),
    clientName: z.string(),
    totalVolume: z.number(),
    averageTicket: z.number(),
    purchaseFrequency: z.number(),
  }),
  highestAverageTicket: z.object({
    clientId: z.string(),
    clientName: z.string(),
    totalVolume: z.number(),
    averageTicket: z.number(),
    purchaseFrequency: z.number(),
  }),
  highestFrequency: z.object({
    clientId: z.string(),
    clientName: z.string(),
    totalVolume: z.number(),
    averageTicket: z.number(),
    purchaseFrequency: z.number(),
  }),
});