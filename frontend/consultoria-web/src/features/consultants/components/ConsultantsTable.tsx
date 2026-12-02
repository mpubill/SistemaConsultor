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

import type { ConsultorDto } from '@/shared/api/generated/model';

interface ConsultantsTableProps {
  consultants: ConsultorDto[];

  canManage: boolean;

  onEdit: (consultant: ConsultorDto) => void;

  onDeactivate: (consultant: ConsultorDto) => void;

  onActivate: (consultant: ConsultorDto) => void;
}

function formatCurrency(value?: string | number): string {
  if (value === undefined || value === '') {
    return '—';
  }

  const numericValue = typeof value === 'number' ? value : Number(value);

  if (Number.isNaN(numericValue)) {
    return '—';
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(numericValue);
}

function formatDate(value?: string): string {
  if (!value) {
    return '—';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '—';
  }

  return new Intl.DateTimeFormat('es-SV', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  }).format(date);
}

export function ConsultantsTable({
  consultants,
  canManage,
  onEdit,
  onDeactivate,
  onActivate,
}: ConsultantsTableProps) {
  return (
    <TableContainer component={Paper} variant="outlined">
      <Table aria-label="Listado de consultores">
        <TableHead>
          <TableRow>
            <TableCell>Nombre</TableCell>

            <TableCell>Área</TableCell>

            <TableCell>Correo</TableCell>

            <TableCell align="right">Tarifa / hora</TableCell>

            <TableCell>Fecha de ingreso</TableCell>

            <TableCell>Estado</TableCell>

            {canManage && <TableCell align="right">Acciones</TableCell>}
          </TableRow>
        </TableHead>

        <TableBody>
          {consultants.map((consultant) => (
            <TableRow key={consultant.consultorId} hover>
              <TableCell>{consultant.nombre ?? '—'}</TableCell>

              <TableCell>{consultant.areaEspecializacion ?? '—'}</TableCell>

              <TableCell>{consultant.emailCorporativo ?? '—'}</TableCell>

              <TableCell align="right">{formatCurrency(consultant.tarifaHora)}</TableCell>

              <TableCell>{formatDate(consultant.fechaIngreso)}</TableCell>

              <TableCell>
                <Chip
                  label={consultant.activo ? 'Activo' : 'Inactivo'}
                  size="small"
                  color={consultant.activo ? 'success' : 'default'}
                  variant={consultant.activo ? 'filled' : 'outlined'}
                />
              </TableCell>

              {canManage && (
                <TableCell align="right">
                  <Tooltip title="Editar consultor">
                    <IconButton
                      onClick={() => {
                        onEdit(consultant);
                      }}
                    >
                      <EditRoundedIcon />
                    </IconButton>
                  </Tooltip>

                  {consultant.activo ? (
                    <Tooltip title="Desactivar consultor">
                      <IconButton
                        color="error"
                        onClick={() => {
                          onDeactivate(consultant);
                        }}
                      >
                        <BlockRoundedIcon />
                      </IconButton>
                    </Tooltip>
                  ) : (
                    <Tooltip title="Reactivar consultor">
                      <IconButton
                        color="success"
                        onClick={() => {
                          onActivate(consultant);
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
