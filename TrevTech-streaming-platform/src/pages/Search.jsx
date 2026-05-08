import { useState } from "react"
import { searchSongs } from "../utils/api"

export default function Search() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState([])

  async function handleSearch(e) {
    e.preventDefault()
    const data = await searchSongs(query)
    setResults(data)
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>🔍 Search Music</h1>

      <form onSubmit={handleSearch}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search songs..."
        />
        <button>Search</button>
      </form>

      <div style={{ marginTop: "20px" }}>
        {results.map(song => (
          <div key={song.id}>
            <h3>{song.title}</h3>
            <p>{song.artist.name}</p>
            <audio controls src={song.preview} />
          </div>
        ))}
      </div>
    </div>
  )
}