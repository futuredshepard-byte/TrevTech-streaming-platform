import { useEffect, useState } from "react";
import { usePlayer } from "../context/PlayerContext";
import "./PlayerBar.css"

export default function PlayerBar() {
  const {
    currentSong,
    isPlaying,
    pauseSong,
    resumeSong,
    stopSong,
    nextSong,
    audioRef
  } = usePlayer();

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!audioRef?.current) return;

    const audio = audioRef.current;

    const updateProgress = () => {
      const value =
        (audio.currentTime / audio.duration) * 100 || 0;

      setProgress(value);
    };

    audio.addEventListener("timeupdate", updateProgress);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
    };
  }, [audioRef]);

  function handleSeek(e) {
    const audio = audioRef.current;
    audio.currentTime =
      (e.target.value / 100) * audio.duration;
  }

  if (!currentSong) return null;

  return (
    <div className="player-bar">

     
      <div className="player-left">
        <img
          src={currentSong?.album?.cover_medium}
          alt=""
        />

        <div>
          <h4>{currentSong?.title}</h4>
          <p>{currentSong?.artist?.name}</p>
        </div>
      </div>

      
      <div className="player-center">
        <div className="controls">
          <button onClick={isPlaying ? pauseSong : resumeSong}>
            {isPlaying ? "⏸" : "▶"}
          </button>

          <button onClick={stopSong}>⏹</button>

          <button onClick={nextSong}>⏭</button>
        </div>

        
        <input
          type="range"
          value={progress}
          onChange={handleSeek}
        />
      </div>

    </div>
  );
}