import { z } from 'zod';
const searchFormSchema = z.object({
  city: z.string().trim().min(1, 'Enter a destination'),
  bookingDates: z.object({from: z.date(), to: z.date()}).refine(({from,to}) => to > from && to - from <= 90 * 86400000, 'Choose a check-out date within 90 nights'),
  roomsCount: z.number().int().min(1).max(10),
});
export { searchFormSchema };
