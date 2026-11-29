import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Eye,
  EyeOff,
  Flag,
  Pause,
  Play,
  RefreshCw,
  Repeat,
  SkipForward,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { Card } from '../cards';
import { shuffle } from '../cards';
import { useSound } from '../useSound';

type Props = {
  teamA: string;
  teamB: string;
  roundSeconds: number;
  deck: Card[];
  soundOn: boolean;
  shuffleOn: boolean;
  onSoundToggle: () => void;
  onEndGame: (scoreA: number, scoreB: number) => void;
  onHome: () => void;
};

const PASS_LIMIT = 1;

export default function GameScreen({
  teamA,
  teamB,
  roundSeconds,
  deck,
  soundOn,
  shuffleOn,
  onSoundToggle,
  onEndGame,
  onHome,
}: Props) {
  // ---- State ----
  const [queue, setQueue] = useState<Card[]>(() => (shuffleOn ? shuffle(deck) : deck.slice()));
  const [current, setCurrent] = useState<Card>(() => queue[0]);
  const [index, setIndex] = useState(0); // number played so far
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);
  const [activeTeam, setActiveTeam] = useState<'A' | 'B'>('A');
  const [secondsLeft, setSecondsLeft] = useState(roundSeconds);
  const [running, setRunning] = useState(false);
  const [passesLeft, setPassesLeft] = useState(PASS_LIMIT);
  const [hidden, setHidden] = useState(false);
  const [flash, setFlash] = useState<'none' | 'correct' | 'taboo'>('none');
  const [lastScorePop, setLastScorePop] = useState<'A' | 'B' | null>(null);
  const [roundOver, setRoundOver] = useState(false);
  const [deckExhausted, setDeckExhausted] = useState(false);

  const play = useSound(soundOn);
  const playRef = useRef(play);
  playRef.current = play;
  const tickedRef = useRef<Set<number>>(new Set());

  const total = deck.length;
  const remaining = Math.max(0, total - index);

  const activeName = activeTeam === 'A' ? teamA : teamB;

  // ---- Timer ----
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  // Ticking sound on last 10s + end buzzer
  useEffect(() => {
    if (!running) {
      tickedRef.current.clear();
      return;
    }
    if (secondsLeft <= 10 && secondsLeft > 0 && !tickedRef.current.has(secondsLeft)) {
      tickedRef.current.add(secondsLeft);
      playRef.current?.('tick');
    }
    if (secondsLeft === 0) {
      setRunning(false);
      setRoundOver(true);
      playRef.current?.('end');
    }
  }, [secondsLeft, running]);

  // ---- Card advancement ----
  const advance = useCallback(() => {
    setIndex((i) => {
      const nextI = i + 1;
      if (nextI >= total) {
        setDeckExhausted(true);
        return i;
      }
      setCurrent(queue[nextI]);
      return nextI;
    });
  }, [queue, total]);

  // ---- Actions ----
  const handleCorrect = useCallback(() => {
    if (roundOver || deckExhausted) return;
    const team = activeTeam;
    if (team === 'A') setScoreA((s) => s + 1);
    else setScoreB((s) => s + 1);
    setLastScorePop(team);
    setFlash('correct');
    playRef.current?.('ding');
    window.setTimeout(() => setFlash('none'), 600);
    window.setTimeout(() => setLastScorePop(null), 900);
    advance();
  }, [activeTeam, advance, roundOver, deckExhausted]);

  const handleTaboo = useCallback(() => {
    if (roundOver || deckExhausted) return;
    setFlash('taboo');
    playRef.current?.('taboo');
    window.setTimeout(() => setFlash('none'), 600);
    advance();
  }, [advance, roundOver, deckExhausted]);

  const handlePass = useCallback(() => {
    if (roundOver || deckExhausted || passesLeft <= 0) return;
    setPassesLeft((p) => p - 1);
    playRef.current?.('buzz');
    advance();
  }, [advance, passesLeft, roundOver, deckExhausted]);

  // ---- Timer controls ----
  const toggleTimer = useCallback(() => {
    if (roundOver || deckExhausted) return;
    setRunning((r) => !r);
  }, [roundOver, deckExhausted]);

  const resetTimer = useCallback(() => {
    setRunning(false);
    setSecondsLeft(roundSeconds);
    setRoundOver(false);
    setPassesLeft(PASS_LIMIT);
    tickedRef.current.clear();
  }, [roundSeconds]);

  // ---- Switch team (ends active turn, hands to other team) ----
  const switchTeam = useCallback(() => {
    setRunning(false);
    setActiveTeam((t) => (t === 'A' ? 'B' : 'A'));
    setSecondsLeft(roundSeconds);
    setRoundOver(false);
    setPassesLeft(PASS_LIMIT);
    tickedRef.current.clear();
  }, [roundSeconds]);

  // ---- Reshuffle remaining (keep scores) ----
  const reshuffle = useCallback(() => {
    setQueue(shuffle(deck));
    setIndex(0);
    setDeckExhausted(false);
  }, [deck]);

  // Sync current card whenever queue is fully replaced
  useEffect(() => {
    if (queue.length > 0) setCurrent(queue[0]);
  }, [queue]);

  // ---- Keyboard shortcuts ----
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.code === 'Space') {
        e.preventDefault();
        toggleTimer();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleCorrect();
      } else if (e.code === 'ArrowDown') {
        e.preventDefault();
        handleTaboo();
      } else if (e.code === 'ArrowUp' || e.code === 'KeyP') {
        e.preventDefault();
        handlePass();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggleTimer, handleCorrect, handleTaboo, handlePass]);

  const timerColor = useMemo(() => {
    if (secondsLeft <= 5) return 'text-crimson';
    if (secondsLeft <= 10) return 'text-gold';
    return 'text-navy';
  }, [secondsLeft]);

  const lowTime = secondsLeft <= 10 && running;

  const passLabel =
    passesLeft > 0 ? `PASS (${passesLeft} Left)` : 'PASS (Used)';

  return (
    <div
      className={`flex min-h-screen flex-col ${
        flash === 'taboo' ? 'animate-flash-red' : ''
      }`}
    >
      {/* ---- Top bar ---- */}
      <header className="sticky top-0 z-20 border-b border-navy-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-2 px-3 py-3 sm:gap-4 sm:px-6">
          <TeamScore
            name={teamA}
            score={scoreA}
            active={activeTeam === 'A'}
            pop={lastScorePop === 'A'}
            accent="emerald"
          />
          <div className="flex shrink-0 flex-col items-center px-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-navy-300">
              Turn
            </span>
            <div className="mt-0.5 flex items-center gap-1.5">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  activeTeam === 'A' ? 'bg-emerald2' : 'bg-gold'
                } animate-pulse`}
              />
              <span className="font-display text-sm font-extrabold text-navy sm:text-base">
                {activeName}
              </span>
            </div>
            <button
              type="button"
              onClick={switchTeam}
              className="mt-1 inline-flex items-center gap-1 rounded-md bg-navy-50 px-2 py-1 text-[11px] font-bold text-navy-600 transition hover:bg-navy-100"
            >
              <Repeat className="h-3 w-3" />
              Switch
            </button>
          </div>
          <TeamScore
            name={teamB}
            score={scoreB}
            active={activeTeam === 'B'}
            pop={lastScorePop === 'B'}
            accent="gold"
          />
        </div>
      </header>

      {/* ---- Main stage ---- */}
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-3 py-4 sm:px-6 sm:py-6">
        {/* Timer */}
        <section className="mb-4 flex flex-col items-center">
          <div
            className={`relative flex items-center gap-3 rounded-2xl bg-white px-6 py-3 shadow-md ring-1 ring-navy-100 ${
              lowTime ? 'ring-2 ring-crimson/40' : ''
            }`}
          >
            <button
              type="button"
              onClick={toggleTimer}
              disabled={roundOver || deckExhausted}
              aria-label={running ? 'Pause timer' : 'Start timer'}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald2 text-white shadow transition hover:bg-emerald2-600 disabled:opacity-40"
            >
              {running ? <Pause className="h-6 w-6" fill="currentColor" /> : <Play className="h-6 w-6" fill="currentColor" />}
            </button>
            <div className="min-w-[120px] text-center">
              <div
                className={`font-display text-5xl font-extrabold tabular-nums leading-none ${timerColor} ${
                  lowTime ? 'animate-pulse' : ''
                }`}
              >
                {String(Math.floor(secondsLeft / 60)).padStart(1, '0')}:
                {String(secondsLeft % 60).padStart(2, '0')}
              </div>
              <div className="mt-0.5 text-[10px] font-bold uppercase tracking-widest text-navy-300">
                {roundOver ? 'Round Over' : running ? 'Live' : 'Paused'}
              </div>
            </div>
            <button
              type="button"
              onClick={resetTimer}
              aria-label="Reset timer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-50 text-navy-600 transition hover:bg-navy-100"
            >
              <RefreshCw className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={onSoundToggle}
              aria-label={soundOn ? 'Mute sounds' : 'Unmute sounds'}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-50 text-navy-600 transition hover:bg-navy-100"
            >
              {soundOn ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </button>
          </div>
          <p className="mt-1.5 text-center text-xs text-navy-400">
            Spacebar = Pause/Resume · → = Correct · ↓ = Taboo
          </p>
        </section>

        {/* Flashcard */}
        <section className="relative mb-4 flex-1">
          <div
            key={current.word + index}
            className={`relative mx-auto flex w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-xl ${
              flash === 'correct' ? 'animate-pulse-ring' : ''
            }`}
          >
            {/* active team stripe */}
            <div
              className={`h-2 w-full ${
                activeTeam === 'A' ? 'bg-emerald2' : 'bg-gold'
              }`}
            />
            <div className="p-5 sm:p-8">
              <div className="mb-1 flex items-center justify-between">
                <span className="rounded-full bg-navy-50 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-navy-400">
                  Card {Math.min(index + 1, total)} / {total}
                </span>
                <button
                  type="button"
                  onClick={() => setHidden((h) => !h)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1 text-[11px] font-bold text-navy-600 transition hover:bg-navy-100"
                >
                  {hidden ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  {hidden ? 'Reveal' : 'Hide'}
                </button>
              </div>

              <div
                className={`relative transition-all ${
                  hidden ? 'select-none blur-xl opacity-30' : 'blur-0 opacity-100'
                }`}
              >
                <p className="text-center text-xs font-bold uppercase tracking-widest text-navy-300">
                  Hulaan ang salita
                </p>
                <h2 className="mt-2 break-words text-center font-display text-4xl font-extrabold leading-tight text-navy sm:text-6xl">
                  {current.word}
                </h2>

                <div className="my-5 h-0.5 w-full bg-navy-100" />

                <p className="mb-3 text-center text-xs font-bold uppercase tracking-widest text-crimson">
                  Bawal banggitin
                </p>
                <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
                  {current.forbidden.map((w) => (
                    <span
                      key={w}
                      className="rounded-xl bg-crimson/10 px-4 py-2.5 font-display text-lg font-bold text-crimson ring-1 ring-crimson/25 sm:text-xl"
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>

              {hidden && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="rounded-full bg-navy px-5 py-2 font-display text-sm font-bold text-white shadow-lg">
                    Card Hidden
                  </span>
                </div>
              )}
            </div>
          </div>

          {deckExhausted && (
            <div className="absolute inset-0 z-10 flex items-center justify-center rounded-3xl bg-white/80 backdrop-blur-sm">
              <div className="text-center">
                <Trophy className="mx-auto h-12 w-12 text-gold" />
                <p className="mt-2 font-display text-xl font-extrabold text-navy">
                  Deck finished!
                </p>
                <p className="text-sm text-navy-500">All 19 cards played.</p>
              </div>
            </div>
          )}
        </section>

        {/* Action buttons */}
        <section className="mb-4 grid grid-cols-3 gap-2.5 sm:gap-3">
          <ActionButton
            onClick={handleCorrect}
            disabled={roundOver || deckExhausted}
            className="bg-emerald2 text-white shadow-lg shadow-emerald2/25 hover:bg-emerald2-600"
          >
            <Check className="h-6 w-6" strokeWidth={3} />
            <span>CORRECT (+1)</span>
          </ActionButton>
          <ActionButton
            onClick={handleTaboo}
            disabled={roundOver || deckExhausted}
            className="bg-crimson text-white shadow-lg shadow-crimson/25 hover:bg-crimson-600"
          >
            <X className="h-6 w-6" strokeWidth={3} />
            <span>TABOO / BUZZ</span>
          </ActionButton>
          <ActionButton
            onClick={handlePass}
            disabled={roundOver || deckExhausted || passesLeft <= 0}
            className="bg-gold text-white shadow-lg shadow-gold/25 hover:bg-gold-600"
          >
            <SkipForward className="h-6 w-6" strokeWidth={3} />
            <span>{passLabel}</span>
          </ActionButton>
        </section>

        {/* Footer */}
        <footer className="flex flex-col items-center justify-between gap-3 border-t border-navy-100 pt-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-navy-50 px-3 py-1.5 text-sm font-bold text-navy-600">
              Cards Remaining: {remaining}/{total}
            </span>
            <button
              type="button"
              onClick={reshuffle}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-bold text-navy-600 ring-1 ring-navy-200 transition hover:bg-navy-50"
            >
              <RefreshCw className="h-4 w-4" />
              Reshuffle
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onHome}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-sm font-bold text-navy-600 ring-1 ring-navy-200 transition hover:bg-navy-50"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onEndGame(scoreA, scoreB)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-5 py-2.5 font-display text-sm font-extrabold text-white shadow-lg transition hover:bg-navy-700"
            >
              <Flag className="h-4 w-4" />
              End Game / Declare Winner
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}

// ---------- sub-components ----------

function TeamScore({
  name,
  score,
  active,
  pop,
  accent,
}: {
  name: string;
  score: number;
  active: boolean;
  pop: boolean;
  accent: 'emerald' | 'gold';
}) {
  const accentRing = active
    ? accent === 'emerald'
      ? 'ring-2 ring-emerald2 shadow-md'
      : 'ring-2 ring-gold shadow-md'
    : 'ring-1 ring-navy-100';
  const accentText = accent === 'emerald' ? 'text-emerald2' : 'text-gold';
  return (
    <div className={`flex min-w-0 flex-1 items-center gap-3 rounded-xl bg-white p-2.5 ${accentRing} sm:p-3`}>
      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-sm font-bold text-navy sm:text-base">{name}</p>
        <p className="text-[10px] font-bold uppercase tracking-wider text-navy-300">
          {active ? 'Active turn' : 'Waiting'}
        </p>
      </div>
      <div className="text-right">
        <span
          key={pop ? `pop-${score}` : score}
          className={`inline-block font-display text-3xl font-extrabold tabular-nums ${accentText} ${
            pop ? 'animate-float-up' : ''
          } sm:text-4xl`}
        >
          {score}
        </span>
      </div>
    </div>
  );
}

function ActionButton({
  children,
  onClick,
  disabled,
  className,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl px-2 py-4 font-display text-xs font-extrabold tracking-wide transition active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm ${className}`}
    >
      {children}
    </button>
  );
}


