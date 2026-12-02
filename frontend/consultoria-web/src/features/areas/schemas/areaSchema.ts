import { z } from 'zod';

export const areaSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(1, 'El nombre es requerido.')
    .max(150, 'El nombre es demasiado largo.'),
});

export type AreaFormValues = z.infer<typeof areaSchema>;
