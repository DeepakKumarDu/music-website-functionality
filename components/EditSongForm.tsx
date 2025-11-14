'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { updateSong } from '@/lib/features/songs/songsSlice';
import { RootState } from '@/lib/store';
import { Song } from '@/lib/features/songs/songsSlice';
import {
  Box,
  Card,
  TextField,
  Button,
  Typography,
  Alert,
  Stack,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';

interface EditSongFormProps {
  songId: string;
}

export default function EditSongForm({ songId }: EditSongFormProps) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { songs } = useSelector((state: RootState) => state.songs);

  const [formData, setFormData] = useState<Song | null>(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const song = songs.find(s => s.id === songId);
    if (song) {
      setFormData(song);
    } else {
      setNotFound(true);
    }
  }, [songId, songs]);

  const validateForm = () => {
    if (!formData) return 'Form data missing';
    if (!formData.title.trim()) return 'Song title is required';
    if (!formData.singer.trim()) return 'Singer name is required';
    if (!formData.album.trim()) return 'Album name is required';
    if (formData.year < 1900 || formData.year > new Date().getFullYear()) return 'Invalid year';
    if (formData.duration < 0) return 'Duration must be positive';
    if (!formData.genre.trim()) return 'Genre is required';
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);
    setError('');

    setTimeout(() => {
      dispatch(updateSong(formData));
      const updatedSongs = songs.map(s => s.id === formData.id ? formData : s);
      localStorage.setItem('songs', JSON.stringify(updatedSongs));
      router.push('/songs');
      setIsLoading(false);
    }, 500);
  };

  if (notFound) {
    return (
      <Card sx={{ padding: 4, textAlign: 'center' }}>
        <Alert severity="error">Song not found</Alert>
        <Button onClick={() => router.push('/songs')} sx={{ marginTop: 2 }}>
          Back to Songs
        </Button>
      </Card>
    );
  }

  if (!formData) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => router.back()}
        sx={{ marginBottom: 2 }}
      >
        Back
      </Button>

      <Card sx={{ padding: 4 }}>
        <Typography variant="h3" sx={{ marginBottom: 3, fontWeight: 700 }}>
          Edit Song
        </Typography>

        {error && <Alert severity="error" sx={{ marginBottom: 2 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2.5}>
            <TextField
              label="Song Title"
              variant="outlined"
              fullWidth
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter song title"
            />
            <TextField
              label="Singer / Artist"
              variant="outlined"
              fullWidth
              value={formData.singer}
              onChange={(e) => setFormData({ ...formData, singer: e.target.value })}
              placeholder="Enter artist name"
            />
            <TextField
              label="Album"
              variant="outlined"
              fullWidth
              value={formData.album}
              onChange={(e) => setFormData({ ...formData, album: e.target.value })}
              placeholder="Enter album name"
            />
            <TextField
              label="Genre"
              variant="outlined"
              fullWidth
              value={formData.genre}
              onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
              placeholder="e.g., Pop, Rock, Jazz"
            />
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
              <TextField
                label="Year"
                type="number"
                variant="outlined"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
              />
              <TextField
                label="Duration (seconds)"
                type="number"
                variant="outlined"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
              />
            </Box>

            <Box sx={{ display: 'flex', gap: 2, marginTop: 2 }}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={isLoading}
              >
                {isLoading ? 'Updating Song...' : 'Update Song'}
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => router.push('/songs')}
              >
                Cancel
              </Button>
            </Box>
          </Stack>
        </Box>
      </Card>
    </Box>
  );
}
