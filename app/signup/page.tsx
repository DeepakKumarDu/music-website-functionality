'use client';

import SignUpForm from '@/components/SignUpForm';
import { Box } from '@mui/material';

export default function SignUpPage() {
  return (
    <Box sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <SignUpForm />
    </Box>
  );
}
