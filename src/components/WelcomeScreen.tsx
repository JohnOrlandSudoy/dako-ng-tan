import { BookOpen, Info, Play, Settings, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';

type Props = {
  teamA: string;
  teamB: string;
  setTeamA: (v: string) => void;
  setTeamB: (v: string) => void;
  roundSeconds: number;
  setRoundSeconds: (v: number) => void;
  shuffleOn: boolean;
  setShuffleOn: (v: boolean) => void;
  soundOn: boolean;
  setSoundOn: (v: boolean) => void;
  onMechanics: () => void;
  onStart: () => void;
};

const TIMER_PRESETS = [30, 45, 60, 75, 90];

export default function WelcomeScreen({
  teamA,
  teamB,
  setTeamA,
  setTeamB,
  roundSeconds,
  setRoundSeconds,
  shuffleOn,
  setShuffleOn,
  soundOn,
  setSoundOn,
  onMechanics,
  onStart,
}: Props) {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-10 sm:px-6">
      {/* decorative glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald2/15 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-navy/5 blur-3xl" />
      </div>

      <div className="w-full max-w-2xl animate-slide-up">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-5 flex items-center justify-center rounded-2xl bg-navy px-5 py-3 text-gold shadow-lg">
            <BookOpen className="mr-2.5 h-7 w-7" strokeWidth={2.4} />
            <span className="font-display text-sm font-bold uppercase tracking-[0.25em] text-white/80">
              PNK Maytungkulin
            </span>
          </div>
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] text-navy sm:text-6xl">
            Bible &amp; Tungkulin
            <span className="mt-1 block text-emerald2">Taboo</span>
          </h1>
          <p className="mt-4 text-base font-medium text-navy-500 sm:text-lg">
            PNK Maytungkulin Monthly Meet-Up
          </p>
          <p className="mt-1 text-sm text-navy-400">
            10-minute ice breaker · Youth Church Officers (ages 13–25)
          </p>
        </div>

        {/* Team names + settings card */}
        <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-xl shadow-navy/5 sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy-400">
                Team A Name
              </span>
              <input
                value={teamA}
                onChange={(e) => setTeamA(e.target.value)}
                maxLength={24}
                className="w-full rounded-xl border border-navy-200 bg-navy-50/40 px-4 py-3 font-display text-lg font-bold text-navy outline-none transition focus:border-emerald2 focus:bg-white"
                placeholder="Team A"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy-400">
                Team B Name
              </span>
              <input
                value={teamB}
                onChange={(e) => setTeamB(e.target.value)}
                maxLength={24}
                className="w-full rounded-xl border border-navy-200 bg-navy-50/40 px-4 py-3 font-display text-lg font-bold text-navy outline-none transition focus:border-emerald2 focus:bg-white"
                placeholder="Team B"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={() => setShowSettings((s) => !s)}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-500 transition hover:text-navy"
          >
            <Settings className="h-4 w-4" />
            {showSettings ? 'Hide' : 'Show'} game settings
          </button>

          {showSettings && (
            <div className="mt-4 grid grid-cols-1 gap-5 rounded-xl bg-navy-50/60 p-4 sm:grid-cols-2">
              <div>
                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-navy-400">
                  Round Timer
                </span>
                <div className="flex flex-wrap gap-2">
                  {TIMER_PRESETS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRoundSeconds(s)}
                      className={`rounded-lg px-3.5 py-2 text-sm font-bold transition ${
                        roundSeconds === s
                          ? 'bg-navy text-white shadow'
                          : 'bg-white text-navy-600 ring-1 ring-navy-200 hover:bg-navy-100'
                      }`}
                    >
                      {s}s
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <ToggleRow
                  label="Shuffle Deck"
                  on={shuffleOn}
                  onToggle={() => setShuffleOn(!shuffleOn)}
                />
                <ToggleRow
                  label="Sound Effects"
                  on={soundOn}
                  onToggle={() => setSoundOn(!soundOn)}
                  icon={soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                />
              </div>
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onMechanics}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-navy-200 bg-white px-6 py-4 font-display text-lg font-bold text-navy transition hover:border-navy-300 hover:bg-navy-50"
          >
            <Info className="h-5 w-5" />
            Mechanics
          </button>
          <button
            type="button"
            onClick={onStart}
            className="inline-flex flex-[2] items-center justify-center gap-2 rounded-xl bg-emerald2 px-6 py-4 font-display text-lg font-extrabold text-white shadow-lg shadow-emerald2/30 transition hover:bg-emerald2-600 hover:shadow-xl active:scale-[0.98]"
          >
            <Play className="h-5 w-5" fill="currentColor" />
            Start Game
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-navy-400">
          19 pre-loaded cards · Works fully offline · Keyboard accessible
        </p>
      </div>
    </div>
  );
}

function ToggleRow({
  label,
  on,
  onToggle,
  icon,
}: {
  label: string;
  on: boolean;
  onToggle: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      role="switch"
      aria-checked={on}
      className="flex items-center justify-between rounded-lg bg-white px-3 py-2.5 ring-1 ring-navy-200"
    >
      <span className="inline-flex items-center gap-2 text-sm font-semibold text-navy-600">
        {icon}
        {label}
      </span>
      <span
        className={`relative h-6 w-11 rounded-full transition ${
          on ? 'bg-emerald2' : 'bg-navy-200'
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
            on ? 'left-[22px]' : 'left-0.5'
          }`}
        />
      </span>
    </button>
  );
}
