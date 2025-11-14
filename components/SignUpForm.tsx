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

export default function SignUpForm() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    if (!formData.name.trim()) return 'Name is required';
    if (!formData.email.trim()) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return 'Invalid email format';
    if (formData.password.length < 6) return 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) return 'Passwords do not match';
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      const user = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
      };

      localStorage.setItem('user', JSON.stringify(user));
      dispatch(setUser(user));
      router.push('/songs');
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Card sx={{ width: '100%', maxWidth: 450, padding: 4 }}>
      <Typography variant="h3" sx={{ marginBottom: 3, textAlign: 'center', fontWeight: 700 }}>
        Create Account
      </Typography>

      {error && <Alert severity="error" sx={{ marginBottom: 2 }}>{error}</Alert>}

      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          label="Full Name"
          variant="outlined"
          fullWidth
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="John Doe"
        />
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
        <TextField
          label="Confirm Password"
          type="password"
          variant="outlined"
          fullWidth
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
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
          {isLoading ? 'Creating Account...' : 'Sign Up'}
        </Button>
      </Box>

      <Typography sx={{ marginTop: 2, textAlign: 'center' }}>
        Already have an account?{' '}
        <Link
          href="/login"
          sx={{ cursor: 'pointer', color: '#667eea', fontWeight: 600 }}
        >
          Login here
        </Link>
      </Typography>
    </Card>
  );
}
