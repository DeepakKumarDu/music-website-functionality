'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/lib/store';
import { setSongs, filterSongs, deleteSong } from '@/lib/features/songs/songsSlice';
import {
  Container,
  Box,
  Button,
  TextField,
  Card,
  CardContent,
  Typography,
  Grid,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Stack,
  AppBar,
  Toolbar,
} from '@mui/material';
import { Edit, Delete, PlayArrow, Add } from '@mui/icons-material';
import Navbar from './Navbar';

export default function SongListPage() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { songs, filteredSongs } = useSelector((state: RootState) => state.songs);
  const { user } = useSelector((state: RootState) => state.auth);

  const [searchTerm, setSearchTerm] = useState('');
  const [singerFilter, setSingerFilter] = useState('');
  const [yearRange, setYearRange] = useState<[number, number]>([1950, new Date().getFullYear()]);
  const [playing, setPlaying] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedSongId, setSelectedSongId] = useState<string | null>(null);

  // Initialize songs from localStorage
  useEffect(() => {
    const storedSongs = localStorage.getItem('songs');
    if (storedSongs) {
      dispatch(setSongs(JSON.parse(storedSongs)));
    } else {
      // Mock data for initial load
      const mockSongs = [
        { id: '1', title: 'Blinding Lights', singer: 'The Weeknd', album: 'After Hours', year: 2019, duration: 200, genre: 'Synthwave', userId: '1' },
        { id: '2', title: 'levitating', singer: 'Dua Lipa', album: 'Future Nostalgia', year: 2020, duration: 203, genre: 'Disco-pop', userId: '1' },
        { id: '3', title: 'Stay', singer: 'The Kid LAROI', album: 'Single', year: 2021, duration: 141, genre: 'Pop', userId: '1' },
      ];
      dispatch(setSongs(mockSongs));
      localStorage.setItem('songs', JSON.stringify(mockSongs));
    }
  }, [dispatch]);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    dispatch(filterSongs({ searchTerm: term, singer: singerFilter, yearRange }));
  };

  const handleSingerFilter = (singer: string) => {
    setSingerFilter(singer);
    dispatch(filterSongs({ searchTerm, singer, yearRange }));
  };

  const handleYearRangeChange = (minYear: number, maxYear: number) => {
    setYearRange([minYear, maxYear]);
    dispatch(filterSongs({ searchTerm, singer: singerFilter, yearRange: [minYear, maxYear] }));
  };

  const handlePlaySong = (songId: string) => {
    setPlaying(playing === songId ? null : songId);
  };

  const handleDeleteSong = (songId: string) => {
    setSelectedSongId(songId);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedSongId) {
      dispatch(deleteSong(selectedSongId));
      const updatedSongs = songs.filter(s => s.id !== selectedSongId);
      localStorage.setItem('songs', JSON.stringify(updatedSongs));
    }
    setDeleteDialogOpen(false);
    setSelectedSongId(null);
  };

  const uniqueSingers = [...new Set(songs.map(s => s.singer))];

  return (
    <Box sx={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', minHeight: '100vh' }}>
      <Navbar />
      <Container maxWidth="lg" sx={{ paddingY: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
          <Typography variant="h2" sx={{ fontWeight: 700 }}>
            My Songs
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            size="large"
            onClick={() => router.push('/songs/add')}
          >
            Add New Song
          </Button>
        </Box>

        {/* Filters Section */}
        <Card sx={{ marginBottom: 3, padding: 3 }}>
          <Typography variant="h5" sx={{ marginBottom: 2, fontWeight: 600 }}>
            Filters & Search
          </Typography>
          <Stack spacing={2}>
            <TextField
              label="Search Songs"
              variant="outlined"
              fullWidth
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search by title or artist..."
            />

            <Box>
              <Typography variant="body2" sx={{ marginBottom: 1, fontWeight: 600 }}>
                Filter by Singer
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip
                  label="All"
                  onClick={() => handleSingerFilter('')}
                  variant={singerFilter === '' ? 'filled' : 'outlined'}
                  color={singerFilter === '' ? 'primary' : 'default'}
                />
                {uniqueSingers.map(singer => (
                  <Chip
                    key={singer}
                    label={singer}
                    onClick={() => handleSingerFilter(singer)}
                    variant={singerFilter === singer ? 'filled' : 'outlined'}
                    color={singerFilter === singer ? 'primary' : 'default'}
                  />
                ))}
              </Box>
            </Box>

            <Box>
              <Typography variant="body2" sx={{ marginBottom: 1, fontWeight: 600 }}>
                Filter by Year Range
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <TextField
                  label="From"
                  type="number"
                  variant="outlined"
                  value={yearRange[0]}
                  onChange={(e) => handleYearRangeChange(parseInt(e.target.value), yearRange[1])}
                  sx={{ width: 120 }}
                />
                <Typography>to</Typography>
                <TextField
                  label="To"
                  type="number"
                  variant="outlined"
                  value={yearRange[1]}
                  onChange={(e) => handleYearRangeChange(yearRange[0], parseInt(e.target.value))}
                  sx={{ width: 120 }}
                />
              </Box>
            </Box>
          </Stack>
        </Card>

        {/* Songs Grid */}
        {filteredSongs.length === 0 ? (
          <Card sx={{ padding: 4, textAlign: 'center' }}>
            <Typography variant="h5" sx={{ color: '#999' }}>
              No songs found. Add your first song!
            </Typography>
          </Card>
        ) : (
          <Grid container spacing={3}>
            {filteredSongs.map(song => (
              <Grid item xs={12} sm={6} md={4} key={song.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: 2,
                    position: 'relative',
                    backgroundColor: playing === song.id ? '#f0f4ff' : '#fff',
                  }}
                >
                  <CardContent sx={{ flex: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, marginBottom: 0.5 }}>
                      {song.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666', marginBottom: 1 }}>
                      {song.singer}
                    </Typography>
                    <Typography variant="caption" sx={{ display: 'block', marginBottom: 0.5 }}>
                      Album: {song.album}
                    </Typography>
                    <Typography variant="caption" sx={{ display: 'block', marginBottom: 0.5 }}>
                      Year: {song.year}
                    </Typography>
                    <Typography variant="caption" sx={{ display: 'block' }}>
                      Genre: {song.genre}
                    </Typography>
                  </CardContent>

                  <Box sx={{ display: 'flex', gap: 1, marginTop: 2 }}>
                    <IconButton
                      color="primary"
                      size="small"
                      onClick={() => handlePlaySong(song.id)}
                      title={playing === song.id ? 'Pause' : 'Play'}
                    >
                      <PlayArrow />
                    </IconButton>
                    <IconButton
                      color="primary"
                      size="small"
                      onClick={() => router.push(`/songs/edit/${song.id}`)}
                      title="Edit"
                    >
                      <Edit />
                    </IconButton>
                    <IconButton
                      color="error"
                      size="small"
                      onClick={() => handleDeleteSong(song.id)}
                      title="Delete"
                    >
                      <Delete />
                    </IconButton>
                  </Box>

                  {playing === song.id && (
                    <Typography variant="caption" sx={{ marginTop: 1, color: '#667eea', fontWeight: 600 }}>
                      ▶ Now Playing
                    </Typography>
                  )}
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Delete Confirmation Dialog */}
        <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
          <DialogTitle>Delete Song</DialogTitle>
          <DialogContent>
            <Typography>Are you sure you want to delete this song? This action cannot be undone.</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
            <Button onClick={confirmDelete} color="error" variant="contained">
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}
