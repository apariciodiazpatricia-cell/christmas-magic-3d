const NOTES = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  REST: 0,
}

const MELODY = [
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4],
  ['REST', 2],
]

const TEMPO = 170
const BEAT = 60 / TEMPO

let audioContext = null
let masterGain = null
let timerId = null
let noteIndex = 0
let isPlaying = false

function ensureContext() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return null
    audioContext = new AudioContextClass()
    masterGain = audioContext.createGain()
    masterGain.gain.value = 0.18
    masterGain.connect(audioContext.destination)
  }
  return audioContext
}

function scheduleNext() {
  if (!isPlaying || !audioContext || !masterGain) return

  const [name, beats] = MELODY[noteIndex]
  const duration = beats * BEAT
  const frequency = NOTES[name]

  if (frequency > 0) {
    const oscillator = audioContext.createOscillator()
    const gain = audioContext.createGain()
    oscillator.type = 'triangle'
    oscillator.frequency.value = frequency

    const now = audioContext.currentTime
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(1, now + 0.02)
    gain.gain.setValueAtTime(1, now + duration * 0.78)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration - 0.02)

    oscillator.connect(gain)
    gain.connect(masterGain)
    oscillator.start(now)
    oscillator.stop(now + duration)
  }

  noteIndex = (noteIndex + 1) % MELODY.length
  timerId = window.setTimeout(scheduleNext, duration * 1000)
}

export async function playMusic() {
  const context = ensureContext()
  if (!context) return false
  if (context.state === 'suspended') {
    await context.resume()
  }
  if (isPlaying) return true
  isPlaying = true
  scheduleNext()
  return true
}

export function pauseMusic() {
  isPlaying = false
  if (timerId) {
    window.clearTimeout(timerId)
    timerId = null
  }
  if (audioContext && audioContext.state === 'running') {
    audioContext.suspend()
  }
}

export function isMusicPlaying() {
  return isPlaying
}
