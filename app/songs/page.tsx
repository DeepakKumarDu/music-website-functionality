'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/lib/store';
import SongListPage from '@/components/SongListPage';

export default function SongsPage() {
  const router = useRouter();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (!isAuthenticated && !localStorage.getItem('user')) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated && !localStorage.getItem('user')) {
    return null;
  }

  return <SongListPage />;
}
