import { usePlayer } from "../context/PlayerContext"

export default function SongCard({ song, playlist }) {
  const { playSong } = usePlayer()

  return (
    <div className="song-card" onClick={() => playSong(song, playlist)}>
        {/* <div className="image-wrapper"> */}
      <img src={song?.album?.cover_medium} alt="" />
      {/* </div> */}
      <h3>{song?.title}</h3>
      <p>{song?.artist?.name}</p>
      {/* <button onClick={() => playSong(song)}>Play</button> */}
    </div>
  )
}