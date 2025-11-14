'use client';

import LoginForm from '@/components/LoginForm';
import { Box } from '@mui/material';

export default function LoginPage() {
  return (
    <Box sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <LoginForm />
    </Box>
  );
}
