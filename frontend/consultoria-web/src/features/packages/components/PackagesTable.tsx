import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';

import {
  Chip,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from '@mui/material';

import type { PaqueteServicioDto } from '@/shared/api/generated/model';

interface PackagesTableProps {
  packages: PaqueteServicioDto[];

  canManage: boolean;

  onEdit: (packageItem: PaqueteServicioDto) => void;

  onDeactivate: (packageItem: PaqueteServicioDto) => void;

  onActivate: (packageItem: PaqueteServicioDto) => void;
}

function currency(value?: string | number) {
  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return '—';
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function PackagesTable({
  packages,
  canManage,
  onEdit,
  onDeactivate,
  onActivate,
}: PackagesTableProps) {
  return (
    <TableContainer component={Paper} variant="outlined">
      <Table aria-label="Listado de paquetes">
        <TableHead>
          <TableRow>
            <TableCell>Paquete</TableCell>
            <TableCell>Consultor</TableCell>
            <TableCell>Área</TableCell>

            <TableCell align="right">Horas</TableCell>

            <TableCell align="right">Tarifa</TableCell>

            <TableCell align="right">Costo</TableCell>

            <TableCell>Estado</TableCell>

            {canManage && <TableCell align="right">Acciones</TableCell>}
          </TableRow>
        </TableHead>

        <TableBody>
          {packages.map((packageItem) => (
            <TableRow key={packageItem.paqueteId} hover>
              <TableCell>{packageItem.nombre ?? '—'}</TableCell>

              <TableCell>{packageItem.consultor ?? '—'}</TableCell>

              <TableCell>{packageItem.areaEspecializacion ?? '—'}</TableCell>

              <TableCell align="right">{packageItem.duracionHoras ?? '—'}</TableCell>

              <TableCell align="right">{currency(packageItem.tarifaHoraAplicada)}</TableCell>

              <TableCell align="right">{currency(packageItem.costo)}</TableCell>

              <TableCell>
                <Chip
                  label={packageItem.activo ? 'Activo' : 'Inactivo'}
                  color={packageItem.activo ? 'success' : 'default'}
                  size="small"
                  variant={packageItem.activo ? 'filled' : 'outlined'}
                />
              </TableCell>

              {canManage && (
                <TableCell align="right">
                  <Tooltip title="Editar paquete">
                    <IconButton
                      onClick={() => {
                        onEdit(packageItem);
                      }}
                    >
                      <EditRoundedIcon />
                    </IconButton>
                  </Tooltip>

                  {packageItem.activo ? (
                    <Tooltip title="Desactivar paquete">
                      <IconButton
                        color="error"
                        onClick={() => {
                          onDeactivate(packageItem);
                        }}
                      >
                        <BlockRoundedIcon />
                      </IconButton>
                    </Tooltip>
                  ) : (
                    <Tooltip title="Reactivar paquete">
                      <IconButton
                        color="success"
                        onClick={() => {
                          onActivate(packageItem);
                        }}
                      >
                        <CheckCircleOutlineRoundedIcon />
                      </IconButton>
                    </Tooltip>
                  )}
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
