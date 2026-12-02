// src/features/reports/api/useReportAreas.ts

import type { AreaEspecializacionDto } from '@/shared/api/generated/model';

import { useGetApiV1AreasEspecializacion } from '@/shared/api/generated/endpoints/especializacion-areas/especializacion-areas';

export function useReportAreas() {
  return useGetApiV1AreasEspecializacion<AreaEspecializacionDto[]>({
    query: {
      select: (response) => {
        if (response.status !== 200) {
          throw new Error('No fue posible obtener las áreas.');
        }

        return response.data.data ?? [];
      },
    },
  });
}
