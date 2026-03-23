import { useState } from 'react'
import './App.css'

type Mood = 'happy' | 'sad' | 'energetic' | 'calm' | 'focused' | 'romantic'

interface Song {
  title: string
  artist: string
  mood: Mood
}

const songDatabase: Song[] = [
  // Happy songs
  { title: "Good Vibrations", artist: "The Beach Boys", mood: "happy" },
  { title: "Happy", artist: "Pharrell Williams", mood: "happy" },
  { title: "Don't Stop Me Now", artist: "Queen", mood: "happy" },
  { title: "Walking on Sunshine", artist: "Katrina & The Waves", mood: "happy" },
  { title: "I Got You (I Feel Good)", artist: "James Brown", mood: "happy" },
  
  // Sad songs
  { title: "Someone Like You", artist: "Adele", mood: "sad" },
  { title: "The Night We Met", artist: "Lord Huron", mood: "sad" },
  { title: "Tears in Heaven", artist: "Eric Clapton", mood: "sad" },
  { title: "Fix You", artist: "Coldplay", mood: "sad" },
  { title: "Skinny Love", artist: "Bon Iver", mood: "sad" },
  
  // Energetic songs
  { title: "Eye of the Tiger", artist: "Survivor", mood: "energetic" },
  { title: "Lose Yourself", artist: "Eminem", mood: "energetic" },
  { title: "Pump It", artist: "The Black Eyed Peas", mood: "energetic" },
  { title: "Thunderstruck", artist: "AC/DC", mood: "energetic" },
  { title: "Till I Collapse", artist: "Eminem", mood: "energetic" },
  
  // Calm songs
  { title: "Weightless", artist: "Marconi Union", mood: "calm" },
  { title: "River Flows in You", artist: "Yiruma", mood: "calm" },
  { title: "Clair de Lune", artist: "Claude Debussy", mood: "calm" },
  { title: "Banana Pancakes", artist: "Jack Johnson", mood: "calm" },
  { title: "Breathe Me", artist: "Sia", mood: "calm" },
  
  // Focused songs
  { title: "Time", artist: "Hans Zimmer", mood: "focused" },
  { title: "Intro", artist: "The xx", mood: "focused" },
  { title: "Chopin Nocturnes", artist: "Frédéric Chopin", mood: "focused" },
  { title: "Lux Aeterna", artist: "Clint Mansell", mood: "focused" },
  { title: "Porcelain", artist: "Moby", mood: "focused" },
  
  // Romantic songs
  { title: "At Last", artist: "Etta James", mood: "romantic" },
  { title: "Thinking Out Loud", artist: "Ed Sheeran", mood: "romantic" },
  { title: "Make You Feel My Love", artist: "Adele", mood: "romantic" },
  { title: "Your Song", artist: "Elton John", mood: "romantic" },
  { title: "La Vie en Rose", artist: "Édith Piaf", mood: "romantic" },
]

const moodEmojis: Record<Mood, string> = {
  happy: '😊',
  sad: '😢',
  energetic: '⚡',
  calm: '🧘',
  focused: '🎯',
  romantic: '💕'
}

const moodDescriptions: Record<Mood, string> = {
  happy: 'Uplifting and joyful tunes',
  sad: 'Melancholic and emotional tracks',
  energetic: 'High-energy workout vibes',
  calm: 'Relaxing and peaceful melodies',
  focused: 'Concentration-boosting ambient sounds',
  romantic: 'Love songs for special moments'
}

function App() {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null)
  const [playlist, setPlaylist] = useState<Song[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const generatePlaylist = (mood: Mood) => {
    setIsGenerating(true)
    setSelectedMood(mood)
    
    // Simulate AI processing
    setTimeout(() => {
      const moodSongs = songDatabase.filter(song => song.mood === mood)
      // Shuffle and pick songs
      const shuffled = [...moodSongs].sort(() => Math.random() - 0.5)
      setPlaylist(shuffled)
      setIsGenerating(false)
    }, 1000)
  }

  return (
    <div className="app">
      <header>
        <h1>🎵 Mood Playlist Generator</h1>
        <p>AI-powered playlists that match your vibe</p>
      </header>

      <main>
        <section className="mood-selector">
          <h2>How are you feeling?</h2>
          <div className="mood-grid">
            {(Object.keys(moodEmojis) as Mood[]).map(mood => (
              <button
                key={mood}
                className={`mood-button ${selectedMood === mood ? 'active' : ''}`}
                onClick={() => generatePlaylist(mood)}
                disabled={isGenerating}
              >
                <span className="mood-emoji">{moodEmojis[mood]}</span>
                <span className="mood-name">{mood}</span>
                <span className="mood-desc">{moodDescriptions[mood]}</span>
              </button>
            ))}
          </div>
        </section>

        {isGenerating && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Generating your perfect playlist...</p>
          </div>
        )}

        {playlist.length > 0 && !isGenerating && (
          <section className="playlist">
            <h2>Your {selectedMood} Playlist {moodEmojis[selectedMood!]}</h2>
            <div className="playlist-stats">
              <span>🎵 {playlist.length} songs</span>
              <span>⏱️ ~{playlist.length * 3.5} mins</span>
            </div>
            <ul className="song-list">
              {playlist.map((song, index) => (
                <li key={index} className="song-item">
                  <span className="song-number">{index + 1}</span>
                  <div className="song-info">
                    <div className="song-title">{song.title}</div>
                    <div className="song-artist">{song.artist}</div>
                  </div>
                  <button className="play-button">▶️</button>
                </li>
              ))}
            </ul>
            <button 
              className="regenerate-button"
              onClick={() => selectedMood && generatePlaylist(selectedMood)}
            >
              🔄 Regenerate Playlist
            </button>
          </section>
        )}

        {!isGenerating && playlist.length === 0 && (
          <div className="empty-state">
            <p>👆 Select your mood above to get started!</p>
          </div>
        )}
      </main>

      <footer>
        <p>Built with AI • 2026 • Personalized Music Experience</p>
      </footer>
    </div>
  )
}

export default App
