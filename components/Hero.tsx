'use client';

import { useRouter } from 'next/navigation';
import { Box, Typography, Button, Container } from '@mui/material';

export default function Hero() {
  const router = useRouter();

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 80px)',
        textAlign: 'center',
        color: '#fff',
        padding: '2rem',
      }}
    >
      <Typography variant="h1" sx={{ marginBottom: '1rem', fontWeight: 800, fontSize: { xs: '2rem', md: '3.5rem' } }}>
        Your Music, Your Way
      </Typography>
      <Typography variant="h5" sx={{ marginBottom: '2rem', fontSize: { xs: '1rem', md: '1.25rem' }, opacity: 0.95 }}>
        Organize, manage, and enjoy your favorite songs in one beautiful place
      </Typography>
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Button
          variant="contained"
          size="large"
          sx={{ backgroundColor: '#fff', color: '#667eea', fontWeight: 700 }}
          onClick={() => router.push('/signup')}
        >
          Get Started
        </Button>
        <Button
          variant="outlined"
          size="large"
          sx={{ borderColor: '#fff', color: '#fff', fontWeight: 700 }}
          onClick={() => router.push('/login')}
        >
          Login
        </Button>
      </Box>
    </Box>
  );
}
