const audioCache = {}

export const preloadAll = (sfxConstants) => {
  Object.values(sfxConstants).forEach(path => {
    if (!audioCache[path]) {
      const audio = new Audio(path)
      audio.preload = 'auto'
      audioCache[path] = audio
    }
  })
}

export const play = (path) => {
  if (!path) return
  
  const cached = audioCache[path]
  const audio = cached ? cached.cloneNode() : new Audio(path)
  
  audio.play()
    .catch(error => {
      console.warn(`Audio playback failed for ${path}:`, error)
    })
}
