import { createContext, useContext, useRef, useState } from "react";

const PlayerContext = createContext();

export function PlayerProvider({ children }) {
  const audioRef = useRef(null);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playlist, setPlaylist] = useState([]);

  function playSong(song, list = []) {
    if (!song.preview) return;

    setCurrentSong(song);
    setPlaylist(list);

    if (audioRef.current) {
      audioRef.current.src = song.preview;
      audioRef.current.play();
      setIsPlaying(true);
    }
  }

  function pauseSong() {
    audioRef.current.pause();
    setIsPlaying(false);
  }
  function resumeSong() {
    audioRef.current.play();
    setIsPlaying(true);
  }

  function stopSong() {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setIsPlaying(false);
  }

  function nextSong() {
    if (!currentSong || playlist.length) return;
    const index = playlist.findIndex((s) => s.id === currentSong.id);
    const next = playlist[index + 1];
    if (next) playSong(next, playlist);
  }

  return (
    <PlayerContext.Provider
      value={{
        playSong,
        pauseSong,
        resumeSong,
        stopSong,
        nextSong,
        currentSong,
        isPlaying,
        audioRef,
      }}
    >
      {children}
      <audio ref={audioRef} />
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  return useContext(PlayerContext);
}
