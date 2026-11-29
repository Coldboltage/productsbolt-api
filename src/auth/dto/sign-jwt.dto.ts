import { z } from 'zod';

export const SignJwtDtoSchema = z.object({
  username: z.string().min(8),
});

export type SignJwtDto = z.infer<typeof SignJwtDtoSchema>;
