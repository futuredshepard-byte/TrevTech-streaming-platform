export async function searchSongs(query) {
  const res = await fetch(`/api/search?q=${query}`)
  const data = await res.json()
  return data.data
}