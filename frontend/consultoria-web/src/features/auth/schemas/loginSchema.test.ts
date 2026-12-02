import { describe, expect, it } from 'vitest';

import { loginSchema } from '@/features/auth/schemas/loginSchema';

describe('loginSchema', () => {
  it('acepta credenciales válidas', () => {
    const result = loginSchema.safeParse({
      email: 'admin@consultoria.com',
      password: 'Password123!',
    });

    expect(result.success).toBe(true);
  });

  it('rechaza un email inválido', () => {
    const result = loginSchema.safeParse({
      email: 'correo-invalido',
      password: 'Password123!',
    });

    expect(result.success).toBe(false);
  });
});
