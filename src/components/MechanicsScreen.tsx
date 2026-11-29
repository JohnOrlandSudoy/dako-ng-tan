import { ArrowRight, Eye, Hand, ListChecks, Mic, Users } from 'lucide-react';
import type { Card } from '../cards';

const SAMPLE: Card = { word: 'PANATA', forbidden: ['panalangin', 'kapilya', 'gabi'] };

const STEPS = [
  {
    icon: Users,
    title: 'Hatiin sa dalawang grupo',
    body: 'Team A at Team B. Pumili ng 1 Clue Giver bawat round.',
  },
  {
    icon: Mic,
    title: 'Ipahula ang MAIN WORD',
    body: 'Sa iyong grupo sa loob ng 60 segundo — hindi bozang salita.',
  },
  {
    icon: Hand,
    title: 'BAWAL ang tatlong Taboo words',
    body: 'Huwag banggitin ang bawal na salita, gumamit ng hand gestures, o mag-spell ng salita.',
  },
  {
    icon: ListChecks,
    title: 'Pindutin ang tamang aksyon',
    body: 'CORRECT (+1) kung nahulaan · TABOO (0) kung nabanggit ang bawal · PASS (1x kada round).',
  },
];

type Props = { onProceed: () => void };

export default function MechanicsScreen({ onProceed }: Props) {
  return (
    <div className="min-h-screen px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl animate-slide-up">
        <header className="mb-7 text-center">
          <span className="inline-block rounded-full bg-gold/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold">
            How to Play
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-navy sm:text-4xl">
            Mekanika ng Laro
          </h1>
        </header>

        {/* Steps */}
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <li
                key={i}
                className="flex items-start gap-3.5 rounded-xl border border-navy-100 bg-white p-4 shadow-sm"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-sm font-extrabold text-emerald2">
                      {i + 1}
                    </span>
                    <h3 className="font-display text-base font-bold text-navy">{s.title}</h3>
                  </div>
                  <p className="mt-0.5 text-sm leading-relaxed text-navy-500">{s.body}</p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Sample card preview */}
        <div className="mt-7">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-navy-400">
            <Eye className="h-4 w-4" />
            Sample Card Preview
          </div>
          <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-lg sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-navy-300">
              Hulaan ang salita
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-navy sm:text-4xl">
              {SAMPLE.word}
            </h2>
            <div className="my-5 h-px w-full bg-navy-100" />
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-crimson">
              Bawal banggitin
            </p>
            <div className="flex flex-wrap gap-2.5">
              {SAMPLE.forbidden.map((w) => (
                <span
                  key={w}
                  className="rounded-lg bg-crimson/10 px-4 py-2 font-display text-base font-bold text-crimson ring-1 ring-crimson/20"
                >
                  {w}
                </span>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onProceed}
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-6 py-4 font-display text-lg font-extrabold text-white shadow-lg transition hover:bg-navy-700 active:scale-[0.99] sm:w-auto sm:px-10"
        >
          Proceed to Game
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
