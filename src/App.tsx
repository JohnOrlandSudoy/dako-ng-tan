import { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import MechanicsScreen from './components/MechanicsScreen';
import GameScreen from './components/GameScreen';
import WinnerScreen from './components/WinnerScreen';
import { CARDS } from './cards';

type Screen = 'welcome' | 'mechanics' | 'game' | 'winner';

export default function App() {
  const [screen, setScreen] = useState<Screen>('welcome');

  const [teamA, setTeamA] = useState('Team A');
  const [teamB, setTeamB] = useState('Team B');
  const [roundSeconds, setRoundSeconds] = useState(60);
  const [shuffleOn, setShuffleOn] = useState(true);
  const [soundOn, setSoundOn] = useState(true);

  const [finalA, setFinalA] = useState(0);
  const [finalB, setFinalB] = useState(0);

  const handleStart = () => setScreen('game');
  const handleMechanics = () => setScreen('mechanics');
  const handleProceed = () => setScreen('game');
  const handleEndGame = (a: number, b: number) => {
    setFinalA(a);
    setFinalB(b);
    setScreen('winner');
  };
  const handlePlayAgain = () => {
    setFinalA(0);
    setFinalB(0);
    setScreen('welcome');
  };
  const handleHome = () => setScreen('welcome');

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-navy">
      {screen === 'welcome' && (
        <WelcomeScreen
          teamA={teamA}
          teamB={teamB}
          setTeamA={setTeamA}
          setTeamB={setTeamB}
          roundSeconds={roundSeconds}
          setRoundSeconds={setRoundSeconds}
          shuffleOn={shuffleOn}
          setShuffleOn={setShuffleOn}
          soundOn={soundOn}
          setSoundOn={setSoundOn}
          onMechanics={handleMechanics}
          onStart={handleStart}
        />
      )}

      {screen === 'mechanics' && <MechanicsScreen onProceed={handleProceed} />}

      {screen === 'game' && (
        <GameScreen
          key={`${teamA}-${teamB}-${shuffleOn}-${roundSeconds}`}
          teamA={teamA}
          teamB={teamB}
          roundSeconds={roundSeconds}
          deck={CARDS}
          soundOn={soundOn}
          shuffleOn={shuffleOn}
          onSoundToggle={() => setSoundOn((s) => !s)}
          onEndGame={handleEndGame}
          onHome={handleHome}
        />
      )}

      {screen === 'winner' && (
        <WinnerScreen
          teamA={teamA}
          teamB={teamB}
          scoreA={finalA}
          scoreB={finalB}
          onPlayAgain={handlePlayAgain}
          onHome={handleHome}
        />
      )}
    </div>
  );
}
