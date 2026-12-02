import { describe, expect, it } from 'vitest';

import { packageSchema } from '@/features/packages/schemas/packageSchema';

describe('packageSchema', () => {
  it('acepta un paquete válido', () => {
    const result = packageSchema.safeParse({
      nombre: 'Consultoría financiera',

      consultorId: '2',

      duracionHoras: '10',

      descripcion: 'Servicio de consultoría.',
    });

    expect(result.success).toBe(true);
  });

  it('rechaza una duración igual a cero', () => {
    const result = packageSchema.safeParse({
      nombre: 'Consultoría financiera',

      consultorId: '2',

      duracionHoras: '0',

      descripcion: 'Servicio de consultoría.',
    });

    expect(result.success).toBe(false);
  });
});
