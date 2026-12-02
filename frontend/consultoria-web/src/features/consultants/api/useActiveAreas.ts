import { useGetApiV1AreasEspecializacion } from '@/shared/api/generated/endpoints/especializacion-areas/especializacion-areas';

export function useActiveAreas(enabled = true) {
  return useGetApiV1AreasEspecializacion({
    query: {
      enabled,

      select: (response) => {
        if (response.status !== 200) {
          return [];
        }

        return (response.data.data ?? []).filter((area) => area.activo === true);
      },
    },
  });
}
