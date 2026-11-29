import { Crown, RotateCcw, Trophy } from 'lucide-react';
import Confetti from './Confetti';

type Props = {
  teamA: string;
  teamB: string;
  scoreA: number;
  scoreB: number;
  onPlayAgain: () => void;
  onHome: () => void;
};

export default function WinnerScreen({
  teamA,
  teamB,
  scoreA,
  scoreB,
  onPlayAgain,
  onHome,
}: Props) {
  const tie = scoreA === scoreB;
  const aWins = scoreA > scoreB;
  const winnerName = tie ? null : aWins ? teamA : teamB;

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <Confetti count={tie ? 40 : 110} />

      <div className="w-full max-w-xl animate-pop-in text-center">
        <div className="mb-4 inline-flex items-center justify-center rounded-full bg-gold/15 px-5 py-2 text-xs font-bold uppercase tracking-widest text-gold">
          Game Over
        </div>

        {tie ? (
          <div className="mb-7">
            <Trophy className="mx-auto h-16 w-16 text-gold" strokeWidth={2} />
            <h1 className="mt-3 font-display text-4xl font-extrabold text-navy sm:text-5xl">
              It&rsquo;s a Tie!
            </h1>
            <p className="mt-2 text-navy-500">Parehong {scoreA} puntos — ang galing ng dalawang grupo!</p>
          </div>
        ) : (
          <div className="mb-7">
            <Crown className="mx-auto h-16 w-16 animate-float-up text-gold" strokeWidth={2} />
            <p className="mt-3 text-sm font-bold uppercase tracking-widest text-emerald2">
              Champion
            </p>
            <h1 className="mt-1 font-display text-4xl font-extrabold leading-tight text-navy sm:text-6xl">
              {winnerName}
            </h1>
            <p className="mt-2 text-navy-500">Panalo sa pamamagitan ng {Math.abs(scoreA - scoreB)} puntos!</p>
          </div>
        )}

        {/* Scoreboard */}
        <div className="mb-7 grid grid-cols-2 gap-3">
          <ScoreCard name={teamA} score={scoreA} winner={aWins} tie={tie} accent="emerald" />
          <ScoreCard name={teamB} score={scoreB} winner={!aWins && !tie} tie={tie} accent="gold" />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onPlayAgain}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald2 px-6 py-4 font-display text-lg font-extrabold text-white shadow-lg shadow-emerald2/30 transition hover:bg-emerald2-600 active:scale-[0.98]"
          >
            <RotateCcw className="h-5 w-5" />
            Play Again (Reset Deck)
          </button>
          <button
            type="button"
            onClick={onHome}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-navy-200 bg-white px-6 py-4 font-display text-lg font-bold text-navy transition hover:bg-navy-50"
          >
            Home
          </button>
        </div>
      </div>
    </div>
  );
}

function ScoreCard({
  name,
  score,
  winner,
  tie,
  accent,
}: {
  name: string;
  score: number;
  winner: boolean;
  tie: boolean;
  accent: 'emerald' | 'gold';
}) {
  const ring = winner
    ? 'ring-2 ring-emerald2 shadow-lg shadow-emerald2/20'
    : tie
      ? 'ring-2 ring-gold/50'
      : 'ring-1 ring-navy-100';
  const accentColor = accent === 'emerald' ? 'text-emerald2' : 'text-gold';
  return (
    <div className={`rounded-2xl bg-white p-5 ${ring}`}>
      <p className="truncate font-display text-base font-bold text-navy">{name}</p>
      <p className={`mt-1 font-display text-4xl font-extrabold ${accentColor}`}>{score}</p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-navy-400"> puntos</p>
    </div>
  );
}
