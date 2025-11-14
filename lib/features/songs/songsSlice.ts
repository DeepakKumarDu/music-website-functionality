import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Song {
  id: string;
  title: string;
  singer: string;
  album: string;
  year: number;
  duration: number;
  genre: string;
  userId: string;
}

interface SongsState {
  songs: Song[];
  filteredSongs: Song[];
  isLoading: boolean;
  error: string | null;
}

const initialState: SongsState = {
  songs: [],
  filteredSongs: [],
  isLoading: false,
  error: null,
};

export const songsSlice = createSlice({
  name: 'songs',
  initialState,
  reducers: {
    setSongs: (state, action: PayloadAction<Song[]>) => {
      state.songs = action.payload;
      state.filteredSongs = action.payload;
    },
    addSong: (state, action: PayloadAction<Song>) => {
      state.songs.push(action.payload);
      state.filteredSongs = state.songs;
    },
    updateSong: (state, action: PayloadAction<Song>) => {
      const index = state.songs.findIndex(s => s.id === action.payload.id);
      if (index !== -1) {
        state.songs[index] = action.payload;
        state.filteredSongs = state.songs;
      }
    },
    deleteSong: (state, action: PayloadAction<string>) => {
      state.songs = state.songs.filter(s => s.id !== action.payload);
      state.filteredSongs = state.songs;
    },
    filterSongs: (state, action: PayloadAction<{
      searchTerm?: string;
      singer?: string;
      yearRange?: [number, number];
    }>) => {
      const { searchTerm = '', singer = '', yearRange } = action.payload;
      
      state.filteredSongs = state.songs.filter(song => {
        const matchesSearch = song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          song.singer.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesSinger = !singer || song.singer.toLowerCase() === singer.toLowerCase();
        const matchesYear = !yearRange || (song.year >= yearRange[0] && song.year <= yearRange[1]);
        
        return matchesSearch && matchesSinger && matchesYear;
      });
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setSongs, addSong, updateSong, deleteSong, filterSongs, setLoading, setError } = songsSlice.actions;
export default songsSlice.reducer;
