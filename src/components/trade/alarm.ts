export const alarm = async (durationSeconds = 3) => {
  const AudioCtx = window.AudioContext
  const ctx = new AudioCtx()

  const osc = ctx.createOscillator()
  const lfo = ctx.createOscillator() // Rapid striker pulse
  const lfoGain = ctx.createGain()
  const masterGain = ctx.createGain()

  osc.type = 'sawtooth'
  osc.frequency.value = 1350

  lfo.type = 'square'
  lfo.frequency.value = 28 // ~28 strikes per second
  lfoGain.gain.value = 180

  lfo.connect(lfoGain)
  lfoGain.connect(osc.frequency)

  masterGain.gain.setValueAtTime(0.15, ctx.currentTime)
  masterGain.gain.exponentialRampToValueAtTime(
    0.001,
    ctx.currentTime + durationSeconds
  )

  osc.connect(masterGain)
  masterGain.connect(ctx.destination)

  osc.start()
  lfo.start()
  osc.stop(ctx.currentTime + durationSeconds)
  lfo.stop(ctx.currentTime + durationSeconds)
}
