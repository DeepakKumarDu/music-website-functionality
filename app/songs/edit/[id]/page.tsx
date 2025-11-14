'use client';

import { useParams } from 'next/navigation';
import EditSongForm from '@/components/EditSongForm';
import Navbar from '@/components/Navbar';
import { Container, Box } from '@mui/material';

export default function EditSongPage() {
  const params = useParams();
  const songId = params?.id as string;

  return (
    <Box sx={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', minHeight: '100vh' }}>
      <Navbar />
      <Container maxWidth="md" sx={{ paddingY: 4 }}>
        <EditSongForm songId={songId} />
      </Container>
    </Box>
  );
}
