import './EasyMode.css';
import { Link } from 'react-router-dom';
import easyCardBack from '/images/card-back-green-easy.png';

type Card = {
  id: number;
  value: string;
  uid?: string;
  isMatched?: boolean;
  png: string;
};

type EasyModeProps = {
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

function EasyMode({
  setGameMode,
  handlePick,
  deck,
  firstPick,
  secondPick,
  score,
  restartGame,
  gameWon,
  bestScore
}: EasyModeProps) {

  return (
    <div className='mode'>
      <div className='score-board'>
        <div className='easy-score-board-header'>Easy Mode</div>
        <div className='score-board-scores'>
          <div className='score'>Score: {score}</div>
          <div className='best-score'>Best Score: {bestScore}</div>
        </div>
      </div>

      <div className='easy-mode-game-container'>

        {deck?.map(cardItem => {
          const isFlipped =
            cardItem.isMatched ||
            cardItem.uid === firstPick?.uid ||
            cardItem.uid === secondPick?.uid;

          return (
            <div
              key={cardItem.uid}
              className='easy-mode-game-card'
              onClick={() => handlePick && handlePick(cardItem)}
              style={{
                pointerEvents: cardItem.isMatched ? 'none' : 'auto',
                cursor: cardItem.isMatched ? 'default' : 'pointer',
                opacity: cardItem.isMatched ? 0.6 : 1
              }}
            >
              <img
                src={isFlipped ? cardItem.png : easyCardBack}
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

export default EasyMode;
