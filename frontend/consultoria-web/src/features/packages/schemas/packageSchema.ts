import { z } from 'zod';

export const packageSchema = z.object({
  nombre: z.string().trim().min(1, 'El nombre es requerido.'),

  consultorId: z.string().min(1, 'Selecciona un consultor.'),

  duracionHoras: z
    .string()
    .trim()
    .min(1, 'La duración es requerida.')
    .refine(
      (value) => {
        const hours = Number(value);

        return Number.isInteger(hours) && hours > 0;
      },
      {
        message: 'La duración debe ser un número entero mayor que 0.',
      },
    ),

  descripcion: z.string().trim().max(1000, 'La descripción es demasiado larga.'),
});

export type PackageFormValues = z.infer<typeof packageSchema>;
