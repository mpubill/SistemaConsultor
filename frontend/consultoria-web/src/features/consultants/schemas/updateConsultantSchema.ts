import { z } from 'zod';

export const updateConsultantSchema = z.object({
  nombre: z.string().trim().min(1, 'El nombre es requerido.'),

  emailCorporativo: z
    .string()
    .trim()
    .min(1, 'El correo es requerido.')
    .email('Ingresa un correo válido.'),

  areaEspecializacionId: z.string().min(1, 'Selecciona un área.'),

  tarifaHora: z
    .string()
    .trim()
    .min(1, 'La tarifa es requerida.')
    .refine(
      (value) => {
        const tarifa = Number(value);

        return Number.isFinite(tarifa) && tarifa > 0;
      },
      {
        message: 'La tarifa debe ser mayor que 0.',
      },
    ),
});

export type UpdateConsultantFormValues = z.infer<typeof updateConsultantSchema>;
