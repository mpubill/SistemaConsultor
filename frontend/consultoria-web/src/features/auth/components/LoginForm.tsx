import { useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';

import { Alert, Button, Stack, TextField } from '@mui/material';

import { useForm } from 'react-hook-form';

import { useNavigate } from 'react-router-dom';

import { usePostApiV1AuthLogin } from '@/shared/api/generated/endpoints/auth/auth';

import { loginSchema, type LoginFormValues } from '@/features/auth/schemas/loginSchema';

import { useAuth } from '@/features/auth/hooks/useAuth';

export function LoginForm() {
  const navigate = useNavigate();

  const { startSession } = useAuth();

  const [loginError, setLoginError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      email: '',
      password: '',
    },
  });

  const loginMutation = usePostApiV1AuthLogin({
    mutation: {
      onSuccess: (response) => {
        if (response.status !== 200) {
          return;
        }

        const loginData = response.data.data;

        if (!loginData?.token) {
          setLoginError('La API no devolvió un token de autenticación.');

          return;
        }

        startSession({
          token: loginData.token,

          expiresAtUtc: loginData.expiresAtUtc,

          userName: loginData.userName,

          email: loginData.email,

          role: loginData.role,
        });

        navigate('/dashboard', {
          replace: true,
        });
      },

      onError: (error) => {
        setLoginError(error.message || 'No fue posible iniciar sesión.');
      },
    },
  });

  const onSubmit = (values: LoginFormValues) => {
    setLoginError(null);

    loginMutation.mutate({
      data: {
        email: values.email,
        password: values.password,
      },
    });
  };

  return (
    <Stack component="form" spacing={2.5} onSubmit={handleSubmit(onSubmit)} noValidate>
      {loginError && <Alert severity="error">{loginError}</Alert>}

      <TextField
        label="Correo electrónico"
        type="email"
        autoComplete="email"
        disabled={loginMutation.isPending}
        error={Boolean(errors.email)}
        helperText={errors.email?.message}
        {...register('email')}
      />

      <TextField
        label="Contraseña"
        type="password"
        autoComplete="current-password"
        disabled={loginMutation.isPending}
        error={Boolean(errors.password)}
        helperText={errors.password?.message}
        {...register('password')}
      />

      <Button type="submit" variant="contained" size="large" disabled={loginMutation.isPending}>
        {loginMutation.isPending ? 'Ingresando...' : 'Iniciar sesión'}
      </Button>
    </Stack>
  );
}
