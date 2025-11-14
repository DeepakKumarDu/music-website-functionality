'use client';

import AddSongForm from '@/components/AddSongForm';
import Navbar from '@/components/Navbar';
import { Container, Box } from '@mui/material';

export default function AddSongPage() {
  return (
    <Box sx={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', minHeight: '100vh' }}>
      <Navbar />
      <Container maxWidth="md" sx={{ paddingY: 4 }}>
        <AddSongForm />
      </Container>
    </Box>
  );
}
