import './HardMode.css';
import { Link } from 'react-router-dom';
import hardCardBack from '/images/card-back-red-hard.png';

type Card = {
  id: number;
  value: string;
  uid?: string;
  isMatched?: boolean;
  png: string;
};

type ModeProps = {
  setGameMode: React.Dispatch<React.SetStateAction<string | null>>;
  handlePick?: (card: Card) => void;
  deck?: Card[];
  firstPick?: Card | null;
  secondPick?: Card | null;
  score?: number;
  restartGame?: () => void;
  gameWon?: boolean;
  bestScore?: number;
}

function HardMode({
  setGameMode,
  handlePick,
  deck,
  firstPick,
  secondPick,
  score,
  restartGame,
  gameWon,
  bestScore
}: ModeProps) {

  return (
    <div className='mode'>
      <div className='score-board'>
        <div className='hard-score-board-header'>Hard Mode</div>
        <div className='score-board-scores'>
          <div className='score'>Score: {score}</div>
          <div className='best-score'>Best Score: {bestScore}</div>
        </div>
      </div>

      <div className='hard-mode-game-container'>

        {deck?.map(cardItem => {
          const isFlipped =
            cardItem.isMatched ||
            cardItem.uid === firstPick?.uid ||
            cardItem.uid === secondPick?.uid;

          return (
            <div
              key={cardItem.uid}
              className='hard-mode-game-card'
              onClick={() => handlePick && handlePick(cardItem)}
              style={{
                pointerEvents: cardItem.isMatched ? 'none' : 'auto',
                cursor: cardItem.isMatched ? 'default' : 'pointer',
                opacity: cardItem.isMatched ? 0.6 : 1
              }}
            >
              <img
                src={isFlipped ? cardItem.png : hardCardBack}
                alt={cardItem.value}
                className='mode-card-image'
              />
            </div>
          );
        })}

      </div>

      <div className='mode-footer'>
        <Link to='/' className='mode-exit-link'>
          <div
            className='mode-exit-button'
            onClick={() => setGameMode(null)}
          >
            Exit Game
          </div>
        </Link>

        <div
          className='mode-restart-button'
          onClick={() => restartGame && restartGame()}
        >
          Restart Game
        </div>
      </div>

      {gameWon && (
        <div className='mode-win-overlay'>
          <div className='mode-win-message'>
            <div className='mode-win-text'>Congratulations! You Won!</div>
            <div className='mode-win-subtext'>Your Score: {score}</div>
            <div>
              <div
                className='mode-restart-button'
                onClick={() => restartGame && restartGame()}
              >
                Play Again
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HardMode;
