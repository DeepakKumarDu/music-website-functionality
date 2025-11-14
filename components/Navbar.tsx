'use client';

import { useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { AppBar, Toolbar, Button, Box, Typography } from '@mui/material';
import { RootState } from '@/lib/store';
import { logout } from '@/lib/features/auth/authSlice';
import Link from 'next/link';

export default function Navbar() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem('user');
    router.push('/');
  };

  return (
    <AppBar position="sticky" elevation={0}>
      <Toolbar sx={{ justifyContent: 'space-between', padding: '1rem 2rem' }}>
        <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: '1px' }}>
            🎵 Music Manager
          </Typography>
        </Link>

        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          {isAuthenticated && user ? (
            <>
              <Typography sx={{ color: '#fff' }}>Welcome, {user.name}</Typography>
              <Button
                color="inherit"
                variant="outlined"
                sx={{ borderColor: '#fff', '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' } }}
                onClick={() => router.push('/songs')}
              >
                My Songs
              </Button>
              <Button
                color="inherit"
                variant="outlined"
                sx={{ borderColor: '#fff', '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' } }}
                onClick={handleLogout}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                color="inherit"
                sx={{ '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' } }}
                onClick={() => router.push('/login')}
              >
                Login
              </Button>
              <Button
                variant="contained"
                sx={{ backgroundColor: '#fff', color: '#667eea' }}
                onClick={() => router.push('/signup')}
              >
                Sign Up
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
