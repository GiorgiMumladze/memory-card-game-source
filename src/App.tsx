import './App.css'
import { Routes, Route, Link } from 'react-router-dom';
import EasyMode from './components/EasyMode'
import MediumMode from './components/MediumMode'
import HardMode from './components/HardMode'
import { useState } from 'react'
import easyCards from './data/easydata.json'
import mediumCards from './data/mediumdata.json'
import hardCards from './data/harddata.json'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import FaviconUpdater from './components/FaviconChanges'

function App() {

  type Card = {
    id: number;
    value: string;
    uid?: string;
    isMatched?: boolean;
    png: string;
  };

  const location = useLocation();

  const [gameMode, setGameMode] = useState<string | null>(null);

  const [firstPick, setFirstPick] = useState<Card | null>(null);
  const [secondPick, setSecondPick] = useState<Card | null>(null);

  const [gameWon, setGameWon] = useState<boolean>(false);

  const [score, setScore] = useState<number>(0);

  const [deck, setDeck] = useState<Card[]>([]);

  const [bestScore, setBestScore] = useState<number>(0);

  function createDeck(mode: string): Card[] {
    let sourceCards;

    if (mode === 'easy') sourceCards = easyCards;
    else if (mode === 'medium') sourceCards = mediumCards;
    else sourceCards = hardCards;

    return sourceCards
      .flatMap(card => [
        { id: card.id, value: card.name, uid: `${card.id}-1-${Math.random()}`, isMatched: false, png: card.png },
        { id: card.id, value: card.name, uid: `${card.id}-2-${Math.random()}`, isMatched: false, png: card.png },
      ])
      .sort(() => Math.random() - 0.5);
  }

  function restartGame() {
    setFirstPick(null);
    setSecondPick(null);
    setScore(0);
    if (!gameMode) return;
    setDeck(createDeck(gameMode));
    setGameWon(false);
  }

  function handlePick(card: Card) {
    if (firstPick && card.uid === firstPick.uid) return;
    if (firstPick && secondPick) return;
    if (card.isMatched) return;

    if (!firstPick) setFirstPick(card);
    else setSecondPick(card);
  }

  useEffect(() => {
    if (!firstPick || !secondPick) return;

    const timeout = setTimeout(() => {
      if (firstPick.value === secondPick.value) {
        setScore(prevScore => prevScore + 10);

        setDeck(prevDeck =>
          prevDeck.map(card =>
            card.uid === firstPick.uid || card.uid === secondPick.uid
              ? { ...card, isMatched: true }
              : card
          )
        );
      } else {
        setScore(prevScore => prevScore - 1);
      }

      setFirstPick(null);
      setSecondPick(null);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [firstPick, secondPick]);


  useEffect(() => {
    if (deck.length === 0) return;

    const allMatched = deck.every(card => card.isMatched);

    if (allMatched) {
      setGameWon(true);

      setBestScore(prevBest =>
        score > prevBest ? score : prevBest
      );
    }
  }, [deck]);

  useEffect(() => {
    if (!gameMode) return;
    setDeck(createDeck(gameMode));
    setFirstPick(null);
    setSecondPick(null);
    setScore(0);
    setGameWon(false);
  }, [gameMode]);

  useEffect(() => {
    if (location.pathname.includes('easyMode')) setGameMode('easy');
    else if (location.pathname.includes('mediumMode')) setGameMode('medium');
    else if (location.pathname.includes('hardMode')) setGameMode('hard');
    else setGameMode(null);
  }, [location.pathname]);

  return (
    <>

      <FaviconUpdater />
      <Routes>
        <Route index element={
          <div className='app'>
            <div className='container'>
              <div className='game-header'>Memory Card Game</div>
              <div className='game-modes-header'>Game Modes</div>
              <div className='game-modes'>
                <Link to='/easyMode' className='mode-link'>
                  <div className='mode-card-easy'
                  >Easy</div>
                </Link>

                <Link to='/mediumMode' className='mode-link'>
                  <div className='mode-card-medium'
                  >Medium</div>
                </Link>

                <Link to='/hardMode' className='mode-link'>
                  <div className='mode-card-hard'
                  >Hard</div>
                </Link>
              </div>
            </div>
          </div>
        } />
        <Route path='easyMode' element={<EasyMode
          setGameMode={setGameMode}
          handlePick={handlePick}
          deck={deck}
          firstPick={firstPick}
          secondPick={secondPick}
          score={score}
          restartGame={restartGame}
          gameWon={gameWon}
          bestScore={bestScore} />} />

        <Route path='mediumMode' element={<MediumMode
          setGameMode={setGameMode}
          handlePick={handlePick}
          deck={deck}
          firstPick={firstPick}
          secondPick={secondPick}
          score={score}
          restartGame={restartGame}
          gameWon={gameWon}
          bestScore={bestScore} />} />

        <Route path='hardMode' element={<HardMode
          setGameMode={setGameMode}
          handlePick={handlePick}
          deck={deck}
          firstPick={firstPick}
          secondPick={secondPick}
          score={score}
          restartGame={restartGame}
          gameWon={gameWon}
          bestScore={bestScore}
        />} />
      </Routes>


    </>
  )
}

export default App
