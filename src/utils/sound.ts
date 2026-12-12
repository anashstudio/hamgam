let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  delaySec = 0
) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch {
    // Audio playback safely ignored if browser blocks context
  }
}

export const soundFX = {
  tap(muted: boolean) {
    if (muted) return;
    playTone(520, 0.06, 'sine', 0.045);
  },
  step(muted: boolean) {
    if (muted) return;
    playTone(440, 0.08, 'triangle', 0.05);
    playTone(587.33, 0.1, 'sine', 0.05, 0.05);
  },
  success(muted: boolean) {
    if (muted) return;
    playTone(523.25, 0.12, 'sine', 0.065, 0);
    playTone(659.25, 0.14, 'sine', 0.065, 0.07);
    playTone(783.99, 0.22, 'triangle', 0.07, 0.14);
  },
  warning(muted: boolean) {
    if (muted) return;
    playTone(310, 0.12, 'triangle', 0.05, 0);
    playTone(260, 0.16, 'sine', 0.045, 0.08);
  },
  levelUp(muted: boolean) {
    if (muted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      playTone(freq, 0.24, 'triangle', 0.075, idx * 0.085);
    });
  },
};
