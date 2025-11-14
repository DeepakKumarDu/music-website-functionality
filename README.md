# Music Manager - Complete Music Management Website

A modern, full-stack music management application built with Next.js, React 19, TypeScript, Redux Toolkit, and Material-UI v7.

## Features

### Authentication
- User registration with email validation
- Secure login with password validation
- Persistent user sessions
- Logout functionality

### Music Management
- Add new songs with complete metadata
- Edit existing songs
- Delete songs with confirmation
- Real-time song filtering
- Search by title or artist name
- Filter by singer (chip-based selection)
- Filter by year range

### User Interface
- Beautiful gradient design with custom Material-UI theme
- Fully responsive for mobile and desktop
- Smooth animations and transitions
- Professional card-based layout
- Real-time play status indicators

### Technical Stack
- **Frontend**: Next.js 16, React 19, TypeScript
- **UI Framework**: Material-UI v7
- **State Management**: Redux Toolkit
- **Styling**: Material-UI with custom theme
- **Storage**: Local storage for persistence

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/YOUR_USERNAME/music-manager.git
cd music-manager
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

\`\`\`
music-manager/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── globals.css          # Global styles
│   ├── page.tsx             # Home page
│   ├── providers.tsx        # Redux provider
│   ├── login/
│   │   └── page.tsx         # Login page
│   ├── signup/
│   │   └── page.tsx         # Sign up page
│   └── songs/
│       ├── page.tsx         # Songs list page
│       ├── add/
│       │   └── page.tsx     # Add song page
│       └── edit/[id]/
│           └── page.tsx     # Edit song page
├── components/
│   ├── Navbar.tsx           # Navigation bar
│   ├── Hero.tsx             # Hero section
│   ├── LoginForm.tsx        # Login form
│   ├── SignUpForm.tsx       # Sign up form
│   ├── SongListPage.tsx     # Songs list
│   ├── AddSongForm.tsx      # Add song form
│   └── EditSongForm.tsx     # Edit song form
├── lib/
│   ├── store.ts             # Redux store
│   ├── theme.ts             # MUI theme
│   ├── features/
│   │   ├── auth/
│   │   │   └── authSlice.ts # Auth reducer
│   │   └── songs/
│   │       └── songsSlice.ts # Songs reducer
└── package.json
\`\`\`

## Usage

### Sign Up
1. Click "Sign Up" button
2. Enter your name, email, and password
3. Confirm password and submit
4. Automatically redirected to songs page

### Login
1. Click "Login" button
2. Enter email and password
3. Submit to access your songs

### Manage Songs
1. Click "Add New Song" to add a song
2. Fill in all fields (title, artist, album, genre, year, duration)
3. Songs are displayed in a grid layout
4. Use search bar to find songs by title or artist
5. Filter by singer or year range
6. Click play icon to indicate now playing
7. Click edit icon to modify song details
8. Click delete icon to remove a song

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [https://vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Vercel will auto-detect Next.js settings
5. Click "Deploy"
6. Your app will be live at `your-app.vercel.app`

### Deploy to Netlify

1. Build the project:
\`\`\`bash
npm run build
\`\`\`

2. Deploy the `.next` folder to Netlify (or use Netlify CLI)

## Environment Variables

Currently, this project doesn't require environment variables. All data is stored locally using browser localStorage.

## Future Enhancements

- Backend API integration
- Database persistence (MongoDB, PostgreSQL, etc.)
- User authentication with JWT
- Cloud storage for song metadata
- Audio file upload and streaming
- Playlist creation
- Social sharing features
- Advanced analytics

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Author

Created as a music management solution.

## Support

For issues and questions, please create an issue in the repository.
