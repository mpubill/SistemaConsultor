import type {
  AreaEspecializacionDto,
  ConsultorDto,
  PaqueteServicioDto,
  PagedResultOfConsultorTopFacturacionDto,
  PagedResultOfPaquetesPorAreaDto,
} from '@/shared/api/generated/model';

import { useGetApiV1Consultores } from '@/shared/api/generated/endpoints/consultores/consultores';

import { useGetApiV1Paquetes } from '@/shared/api/generated/endpoints/paquetes/paquetes';

import { useGetApiV1AreasEspecializacion } from '@/shared/api/generated/endpoints/especializacion-areas/especializacion-areas';

import {
  useGetApiV1ReportesConsultoresTopFacturacion,
  useGetApiV1ReportesPaquetesPorArea,
} from '@/shared/api/generated/endpoints/reportes/reportes';

export function useDashboardData() {
  const consultantsQuery = useGetApiV1Consultores<ConsultorDto[]>({
    query: {
      select: (response) => {
        if (response.status !== 200) {
          throw new Error('No fue posible obtener los consultores.');
        }

        return response.data.data ?? [];
      },
    },
  });

  const packagesQuery = useGetApiV1Paquetes<PaqueteServicioDto[]>({
    query: {
      select: (response) => {
        if (response.status !== 200) {
          throw new Error('No fue posible obtener los paquetes.');
        }

        return response.data.data ?? [];
      },
    },
  });

  const areasQuery = useGetApiV1AreasEspecializacion<AreaEspecializacionDto[]>({
    query: {
      select: (response) => {
        if (response.status !== 200) {
          throw new Error('No fue posible obtener las áreas.');
        }

        return response.data.data ?? [];
      },
    },
  });

  const topConsultantsQuery =
    useGetApiV1ReportesConsultoresTopFacturacion<PagedResultOfConsultorTopFacturacionDto>(
      {
        Page: 1,
        PageSize: 5,
        SortBy: 'TotalFacturado',
        SortDir: 'desc',
      },
      {
        query: {
          select: (response) => {
            if (response.status !== 200) {
              throw new Error('No fue posible obtener el reporte de consultores.');
            }

            return (
              response.data.data ?? {
                items: [],
                totalCount: 0,
                page: 1,
                pageSize: 5,
                totalPages: 0,
              }
            );
          },
        },
      },
    );

  const packagesByAreaQuery = useGetApiV1ReportesPaquetesPorArea<PagedResultOfPaquetesPorAreaDto>(
    {
      Page: 1,
      PageSize: 50,
      SortBy: 'CantidadPaquetes',
      SortDir: 'desc',
    },
    {
      query: {
        select: (response) => {
          if (response.status !== 200) {
            throw new Error('No fue posible obtener el reporte por área.');
          }

          return (
            response.data.data ?? {
              items: [],
              totalCount: 0,
              page: 1,
              pageSize: 50,
              totalPages: 0,
            }
          );
        },
      },
    },
  );

  const isPending =
    consultantsQuery.isPending ||
    packagesQuery.isPending ||
    areasQuery.isPending ||
    topConsultantsQuery.isPending ||
    packagesByAreaQuery.isPending;

  const isFetching =
    consultantsQuery.isFetching ||
    packagesQuery.isFetching ||
    areasQuery.isFetching ||
    topConsultantsQuery.isFetching ||
    packagesByAreaQuery.isFetching;

  const error =
    consultantsQuery.error ??
    packagesQuery.error ??
    areasQuery.error ??
    topConsultantsQuery.error ??
    packagesByAreaQuery.error;

  const refetchAll = async () => {
    await Promise.all([
      consultantsQuery.refetch(),
      packagesQuery.refetch(),
      areasQuery.refetch(),
      topConsultantsQuery.refetch(),
      packagesByAreaQuery.refetch(),
    ]);
  };

  return {
    consultants: consultantsQuery.data ?? [],

    packages: packagesQuery.data ?? [],

    areas: areasQuery.data ?? [],

    topConsultants: topConsultantsQuery.data?.items ?? [],

    packagesByArea: packagesByAreaQuery.data?.items ?? [],

    isPending,
    isFetching,
    error,
    refetchAll,
  };
}
