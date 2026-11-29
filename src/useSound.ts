import { useCallback, useEffect, useRef } from 'react';

type SoundName = 'ding' | 'buzz' | 'taboo' | 'tick' | 'end';

/**
 * Web Audio API sound effects, generated programmatically so the app
 * works fully offline with zero external assets.
 */
export function useSound(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);

  const getCtx = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    if (!ctxRef.current) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctor) return null;
      ctxRef.current = new Ctor();
    }
    if (ctxRef.current.state === 'suspended') void ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  const tone = useCallback(
    (
      freq: number,
      duration: number,
      type: OscillatorType = 'sine',
      startAt = 0,
      gain = 0.18,
    ) => {
      if (!enabled) return;
      const ctx = getCtx();
      if (!ctx) return;
      const t0 = ctx.currentTime + startAt;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + duration + 0.02);
    },
    [enabled, getCtx],
  );

  const play = useCallback(
    (name: SoundName) => {
      if (!enabled) return;
      const ctx = getCtx();
      if (!ctx) return;
      switch (name) {
        case 'ding':
          tone(880, 0.18, 'triangle', 0, 0.22);
          tone(1320, 0.22, 'triangle', 0.06, 0.16);
          break;
        case 'buzz':
          // square-wave error buzz
          tone(180, 0.25, 'square', 0, 0.2);
          tone(120, 0.3, 'square', 0.08, 0.16);
          break;
        case 'taboo':
          tone(160, 0.35, 'sawtooth', 0, 0.22);
          tone(90, 0.4, 'sawtooth', 0.05, 0.18);
          break;
        case 'tick':
          tone(1200, 0.05, 'square', 0, 0.08);
          break;
        case 'end':
          tone(440, 0.18, 'sawtooth', 0, 0.22);
          tone(330, 0.22, 'sawtooth', 0.14, 0.2);
          tone(220, 0.4, 'sawtooth', 0.3, 0.2);
          break;
      }
    },
    [enabled, getCtx, tone],
  );

  useEffect(
    () => () => {
      ctxRef.current?.close().catch(() => {});
      ctxRef.current = null;
    },
    [],
  );

  return play;
}
