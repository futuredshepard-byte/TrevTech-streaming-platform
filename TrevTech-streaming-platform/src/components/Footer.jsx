import { usePlayer } from "../context/PlayerContext"

export  function playerBar() {
    const { currentSong } = usePlayer()

    if (!currentSong) return null
    return (
        <div className="player-bar">
            <img src={currentSong.album.cover_small} alt={currentSong.title} />
            <p>Now Playing: {currentSong.title}</p>
        </div>

    )
}

export default function Footer() {
    return (
        <footer className="footer">
            {/* <p>&copy; 2024 TrevTech Music. All rights reserved.</p> */}
        </footer>
    )
}