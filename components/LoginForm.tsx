'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { setUser } from '@/lib/features/auth/authSlice';
import {
  Box,
  Card,
  TextField,
  Button,
  Typography,
  Alert,
  Link,
} from '@mui/material';

export default function LoginForm() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError('Email and password are required');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      const user = {
        id: Date.now().toString(),
        name: formData.email.split('@')[0],
        email: formData.email,
      };

      localStorage.setItem('user', JSON.stringify(user));
      dispatch(setUser(user));
      router.push('/songs');
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Card sx={{ width: '100%', maxWidth: 400, padding: 4 }}>
      <Typography variant="h3" sx={{ marginBottom: 3, textAlign: 'center', fontWeight: 700 }}>
        Welcome Back
      </Typography>

      {error && <Alert severity="error" sx={{ marginBottom: 2 }}>{error}</Alert>}

      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          label="Email"
          type="email"
          variant="outlined"
          fullWidth
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="john@example.com"
        />
        <TextField
          label="Password"
          type="password"
          variant="outlined"
          fullWidth
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          placeholder="••••••"
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={isLoading}
          sx={{ marginTop: 2 }}
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </Button>
      </Box>

      <Typography sx={{ marginTop: 2, textAlign: 'center' }}>
        Don't have an account?{' '}
        <Link
          href="/signup"
          sx={{ cursor: 'pointer', color: '#667eea', fontWeight: 600 }}
        >
          Sign up here
        </Link>
      </Typography>
    </Card>
  );
}
