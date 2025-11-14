'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/lib/store';
import { Container, Box } from '@mui/material';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';

export default function Home() {
  const router = useRouter();
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      router.push('/songs');
    }
  }, [router, isAuthenticated]);

  return (
    <Box sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: '100vh' }}>
      <Navbar />
      <Container maxWidth="lg">
        <Hero />
      </Container>
    </Box>
  );
}
