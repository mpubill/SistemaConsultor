import { useState } from 'react';

import FilterAltRoundedIcon from '@mui/icons-material/FilterAltRounded';
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded';

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  TextField,
  Typography,
} from '@mui/material';

import type {
  GetApiV1ReportesPaquetesPorAreaParams,
  PagedResultOfPaquetesPorAreaDto,
} from '@/shared/api/generated/model';

import { useGetApiV1ReportesPaquetesPorArea } from '@/shared/api/generated/endpoints/reportes/reportes';

import { useReportAreas } from '@/features/reports/api/useReportAreas';

import { formatCurrency, formatNumber } from '@/features/reports/utils/reportFormatters';

type ActiveFilter = '' | 'true' | 'false';

type SortDirection = 'asc' | 'desc';

interface PackagesFilters {
  areaId: string;
  packageName: string;
  active: ActiveFilter;
}

const defaultFilters: PackagesFilters = {
  areaId: '',
  packageName: '',
  active: '',
};

export function PackagesByAreaReport() {
  const [draftFilters, setDraftFilters] = useState<PackagesFilters>(defaultFilters);

  const [filters, setFilters] = useState<PackagesFilters>(defaultFilters);

  const [page, setPage] = useState(1);

  const [pageSize, setPageSize] = useState(10);

  const [sortBy, setSortBy] = useState('');

  const [sortDir, setSortDir] = useState<SortDirection>('asc');

  const areasQuery = useReportAreas();

  const params: GetApiV1ReportesPaquetesPorAreaParams = {
    AreaEspecializacionId: filters.areaId ? Number(filters.areaId) : undefined,

    NombrePaquete: filters.packageName.trim() || undefined,

    Activo: filters.active === '' ? undefined : filters.active === 'true',

    Page: page,
    PageSize: pageSize,

    SortBy: sortBy || undefined,

    SortDir: sortBy ? sortDir : undefined,
  };

  const {
    data: report,
    isPending,
    isError,
    error,
    isFetching,
  } = useGetApiV1ReportesPaquetesPorArea<PagedResultOfPaquetesPorAreaDto>(params, {
    query: {
      select: (response) => {
        if (response.status !== 200) {
          throw new Error('No fue posible obtener el reporte.');
        }

        return (
          response.data.data ?? {
            items: [],
            totalCount: 0,
            page: 1,
            pageSize,
            totalPages: 0,
          }
        );
      },
    },
  });

  const handleApplyFilters = () => {
    setPage(1);

    setFilters({
      ...draftFilters,
      packageName: draftFilters.packageName.trim(),
    });
  };

  const handleClearFilters = () => {
    setDraftFilters(defaultFilters);

    setFilters(defaultFilters);

    setPage(1);
  };

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortDir((current) => (current === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortDir('asc');
    }

    setPage(1);
  };

  if (isPending) {
    return (
      <Stack
        sx={{
          minHeight: 300,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <CircularProgress />
      </Stack>
    );
  }

  if (isError) {
    return <Alert severity="error">{error.message}</Alert>;
  }

  const items = report.items ?? [];

  const totalCount = Number(report.totalCount);

  return (
    <Stack spacing={3}>
      <Box>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
          }}
        >
          Paquetes por área
        </Typography>

        <Typography
          color="text.secondary"
          sx={{
            mt: 0.5,
          }}
        >
          Resumen de paquetes, horas y costos agrupados por área.
        </Typography>
      </Box>

      <Paper
        variant="outlined"
        sx={{
          p: 2,
        }}
      >
        <Box
          sx={{
            display: 'grid',

            gridTemplateColumns: {
              xs: '1fr',
              md: 'repeat(3, 1fr)',
            },

            gap: 2,
          }}
        >
          <TextField
            select
            label="Área"
            value={draftFilters.areaId}
            onChange={(event) => {
              setDraftFilters((current) => ({
                ...current,
                areaId: event.target.value,
              }));
            }}
          >
            <MenuItem value="">Todas las áreas</MenuItem>

            {(areasQuery.data ?? []).map((area) => (
              <MenuItem key={area.areaEspecializacionId} value={String(area.areaEspecializacionId)}>
                {area.nombre}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Nombre de paquete"
            value={draftFilters.packageName}
            onChange={(event) => {
              setDraftFilters((current) => ({
                ...current,
                packageName: event.target.value,
              }));
            }}
          />

          <TextField
            select
            label="Estado"
            value={draftFilters.active}
            onChange={(event) => {
              setDraftFilters((current) => ({
                ...current,

                active: event.target.value as ActiveFilter,
              }));
            }}
          >
            <MenuItem value="">Todos</MenuItem>

            <MenuItem value="true">Activos</MenuItem>

            <MenuItem value="false">Inactivos</MenuItem>
          </TextField>
        </Box>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 1,
            mt: 2,
          }}
        >
          <Button
            variant="outlined"
            startIcon={<RestartAltRoundedIcon />}
            onClick={handleClearFilters}
          >
            Limpiar
          </Button>

          <Button
            variant="contained"
            startIcon={<FilterAltRoundedIcon />}
            onClick={handleApplyFilters}
          >
            Aplicar filtros
          </Button>
        </Box>
      </Paper>

      {isFetching && <Alert severity="info">Actualizando reporte...</Alert>}

      <Paper variant="outlined">
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  <TableSortLabel
                    active={sortBy === 'AreaEspecializacion'}
                    direction={sortBy === 'AreaEspecializacion' ? sortDir : 'asc'}
                    onClick={() => {
                      handleSort('AreaEspecializacion');
                    }}
                  >
                    Área
                  </TableSortLabel>
                </TableCell>

                <TableCell align="right">
                  <TableSortLabel
                    active={sortBy === 'CantidadPaquetes'}
                    direction={sortBy === 'CantidadPaquetes' ? sortDir : 'asc'}
                    onClick={() => {
                      handleSort('CantidadPaquetes');
                    }}
                  >
                    Paquetes
                  </TableSortLabel>
                </TableCell>

                <TableCell align="right">
                  <TableSortLabel
                    active={sortBy === 'TotalHoras'}
                    direction={sortBy === 'TotalHoras' ? sortDir : 'asc'}
                    onClick={() => {
                      handleSort('TotalHoras');
                    }}
                  >
                    Horas
                  </TableSortLabel>
                </TableCell>

                <TableCell align="right">
                  <TableSortLabel
                    active={sortBy === 'CostoTotal'}
                    direction={sortBy === 'CostoTotal' ? sortDir : 'asc'}
                    onClick={() => {
                      handleSort('CostoTotal');
                    }}
                  >
                    Costo total
                  </TableSortLabel>
                </TableCell>

                <TableCell align="right">
                  <TableSortLabel
                    active={sortBy === 'CostoPromedio'}
                    direction={sortBy === 'CostoPromedio' ? sortDir : 'asc'}
                    onClick={() => {
                      handleSort('CostoPromedio');
                    }}
                  >
                    Costo promedio
                  </TableSortLabel>
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {items.map((item) => (
                <TableRow hover key={item.areaEspecializacionId}>
                  <TableCell>{item.areaEspecializacion ?? '—'}</TableCell>

                  <TableCell align="right">{formatNumber(item.cantidadPaquetes)}</TableCell>

                  <TableCell align="right">{formatNumber(item.totalHoras)}</TableCell>

                  <TableCell align="right">{formatCurrency(item.costoTotal)}</TableCell>

                  <TableCell align="right">{formatCurrency(item.costoPromedio)}</TableCell>
                </TableRow>
              ))}

              {items.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    align="center"
                    sx={{
                      py: 5,
                    }}
                  >
                    No se encontraron resultados.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={Number.isFinite(totalCount) ? totalCount : 0}
          page={page - 1}
          rowsPerPage={pageSize}
          rowsPerPageOptions={[5, 10, 25, 50]}
          labelRowsPerPage="Registros por página:"
          onPageChange={(_, newPage) => {
            setPage(newPage + 1);
          }}
          onRowsPerPageChange={(event) => {
            setPageSize(Number(event.target.value));

            setPage(1);
          }}
        />
      </Paper>
    </Stack>
  );
}
