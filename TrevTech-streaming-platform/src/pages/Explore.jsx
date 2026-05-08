import { useEffect, useState } from "react"
import { searchSongs } from "../utils/api"
import SongCard from "../components/SongCard"
// import logo from "../assets/logo-real1.png"

export default function Explore() {
    const [songs, setSongs] = useState([])
    const [query, setQuery] = useState("")
     const [scrolled, setScrolled] = useState(false)

    
    useEffect(() => {
        loadSongs()
    }, [])

    async function loadSongs(searchTerm = "trending") {
        const data = await searchSongs(searchTerm)
        setSongs(data)

    }
    function handleSearch(e) {
        e.preventDefault()
        if (query.trim() === "") return
        loadSongs(query)
    }

    function handlePlay(song) {
        console.log("Playing:", song.title)
    }

    useEffect(() => {
  function handleScroll() {
    setScrolled(window.scrollY > 10)
  }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
}, [])
    return (
        <div className="home">
          <div className={`home-header ${scrolled ? "scrolled" : ""}`}>
                {/* <img src={logo} alt="TrevTech Logo" /> */}
                {/* <h1>Explore 🔥</h1> */}

                <div className="searchbox">
                    <form onSubmit={handleSearch}>
                        <input
                            type="text"
                            placeholder="Search songs..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                        <button type="submit">Search</button>
                    </form>
                </div>
            </div>

            <div className="song-grid">
                {songs.map(song => (
                    <SongCard
                        key={song.id}
                        song={song}
                        onPlay={handlePlay}
                    />

                ))}
            </div>
        </div>
    )
}


