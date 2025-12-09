import { useState } from "react";

const Box = () => {
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);

  const cards = [
    { id: 1, icon: "🌟" },
    { id: 2, icon: "🎵" },
    { id: 3, icon: "❤️" },
    { id: 4, icon: "🌟" },
    { id: 5, icon: "❤️" },
    { id: 6, icon: "🎵" },
    { id: 7, icon: "🚀" },
    { id: 8, icon: "🎨" },
    { id: 9, icon: "🔥" },
    { id: 10, icon: "🎨" },
    { id: 11, icon: "🚀" },
    { id: 12, icon: "🔥" },
  ];

  const handleFlip = (idx) => {
    if (flipped.length === 2 || flipped.includes(idx) || matched.includes(idx) || gameComplete)
      return;

    const newFlipped = [...flipped, idx];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      const [first, second] = newFlipped;
      if (cards[first].icon === cards[second].icon) {
        const newMatched = [...matched, first, second];
        setMatched(newMatched);
        setFlipped([]);
        
        // Check if game is complete
        if (newMatched.length === cards.length) {
          setTimeout(() => setGameComplete(true), 600);
        }
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  };

  const resetGame = () => {
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setGameComplete(false);
  };

  return (
    <>
      <div className="game-info">
        <span className="moves">Moves: {moves}</span>
        <button className="reset-btn" onClick={resetGame}>
          🔄 New Game
        </button>
      </div>
      
      {gameComplete && (
        <div className="win-message">
          🎉 Congratulations! You won in {moves} moves!
        </div>
      )}
      
      <div className="main">
        {cards.map((card, idx) => {
          const isFlipped = flipped.includes(idx) || matched.includes(idx);
          return (
            <div
              key={idx}
              className={`card ${isFlipped ? "flipped" : ""}`}
              onClick={() => handleFlip(idx)}
            >
              <div className="card-inner">
                <div className="card-front">?</div>
                <div className="card-back">{card.icon}</div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Box;