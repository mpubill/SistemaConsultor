import { Box, Paper, Skeleton, Stack } from '@mui/material';

export function DashboardSkeleton() {
  return (
    <Stack spacing={3}>
      <Box>
        <Skeleton width={230} height={50} />

        <Skeleton width={330} />
      </Box>

      <Box
        sx={{
          display: 'grid',

          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            xl: 'repeat(4, 1fr)',
          },

          gap: 2,
        }}
      >
        {Array.from({
          length: 4,
        }).map((_, index) => (
          <Paper
            key={index}
            variant="outlined"
            sx={{
              p: 3,
            }}
          >
            <Skeleton width="60%" />

            <Skeleton width="40%" height={45} />

            <Skeleton width="70%" />
          </Paper>
        ))}
      </Box>

      <Box
        sx={{
          display: 'grid',

          gridTemplateColumns: {
            xs: '1fr',
            xl: 'repeat(2, 1fr)',
          },

          gap: 2,
        }}
      >
        {Array.from({
          length: 2,
        }).map((_, index) => (
          <Paper
            key={index}
            variant="outlined"
            sx={{
              p: 3,
              minHeight: 380,
            }}
          >
            <Skeleton width="50%" height={40} />

            <Skeleton
              variant="rectangular"
              height={280}
              sx={{
                mt: 2,
              }}
            />
          </Paper>
        ))}
      </Box>
    </Stack>
  );
}
