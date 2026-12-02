import type { ConsultorDto } from '@/shared/api/generated/model';

import { useGetApiV1Consultores } from '@/shared/api/generated/endpoints/consultores/consultores';

export function useActiveConsultants(enabled = true) {
  return useGetApiV1Consultores<ConsultorDto[]>({
    query: {
      enabled,

      select: (response) => {
        if (response.status !== 200) {
          throw new Error('No fue posible obtener los consultores.');
        }

        return (response.data.data ?? []).filter((consultant) => consultant.activo === true);
      },
    },
  });
}
