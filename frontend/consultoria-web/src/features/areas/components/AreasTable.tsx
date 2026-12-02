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

import type { AreaEspecializacionDto } from '@/shared/api/generated/model';

interface AreasTableProps {
  areas: AreaEspecializacionDto[];

  canManage: boolean;

  onEdit: (area: AreaEspecializacionDto) => void;

  onDeactivate: (area: AreaEspecializacionDto) => void;

  onActivate: (area: AreaEspecializacionDto) => void;
}

export function AreasTable({
  areas,
  canManage,
  onEdit,
  onDeactivate,
  onActivate,
}: AreasTableProps) {
  return (
    <TableContainer component={Paper} variant="outlined">
      <Table aria-label="Listado de áreas">
        <TableHead>
          <TableRow>
            <TableCell>Nombre</TableCell>

            <TableCell>Estado</TableCell>

            {canManage && <TableCell align="right">Acciones</TableCell>}
          </TableRow>
        </TableHead>

        <TableBody>
          {areas.map((area) => (
            <TableRow key={area.areaEspecializacionId} hover>
              <TableCell>{area.nombre ?? '—'}</TableCell>

              <TableCell>
                <Chip
                  label={area.activo ? 'Activa' : 'Inactiva'}
                  size="small"
                  color={area.activo ? 'success' : 'default'}
                  variant={area.activo ? 'filled' : 'outlined'}
                />
              </TableCell>

              {canManage && (
                <TableCell align="right">
                  <Tooltip title="Editar área">
                    <IconButton
                      onClick={() => {
                        onEdit(area);
                      }}
                    >
                      <EditRoundedIcon />
                    </IconButton>
                  </Tooltip>

                  {area.activo ? (
                    <Tooltip title="Desactivar área">
                      <IconButton
                        color="error"
                        onClick={() => {
                          onDeactivate(area);
                        }}
                      >
                        <BlockRoundedIcon />
                      </IconButton>
                    </Tooltip>
                  ) : (
                    <Tooltip title="Reactivar área">
                      <IconButton
                        color="success"
                        onClick={() => {
                          onActivate(area);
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
