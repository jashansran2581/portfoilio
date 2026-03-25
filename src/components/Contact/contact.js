import "./contact.css";
import Walmart from "../../assets/maze.png";
import Adobe from "../../assets/Memory.png";
import Microsoft from "../../assets/tictactoe.png";
import Facebook from "../../assets/flipcoin.png";
import Linkdin from "../../assets/Linkdin.jpg";
import Github from "../../assets/github-repositories-1.jpg";
import youtubeIcon from "../../assets/youtube.png";
import instagramIcon from "../../assets/instagram.png";
import React, { useState, useEffect } from "react";

/* ────────────────────── Tic Tac Toe ────────────────────── */
const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const winner = calculateWinner(board);
  const status = winner ? `Winner: ${winner}` : `Turn: ${isXTurn ? "X" : "O"}`;

  function handleClick(index) {
    if (board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";
    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  }

  return (
    <div className="gameContainer">
      <h2>{status}</h2>
      <div className="board">
        {board.map((cell, i) => (
          <button key={i} className="cell" onClick={() => handleClick(i)}>
            {cell}
          </button>
        ))}
      </div>
    </div>
  );
};

const calculateWinner = (squares) => {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6],
  ];
  for (let [a,b,c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
};

/* ────────────────────── Flip Coin ──────────────────────── */
const FlipCoin = () => {
  const [result, setResult] = useState(null);
  const [flipping, setFlipping] = useState(false);

  const flip = () => {
    setFlipping(true);
    setTimeout(() => {
      const coin = Math.random() < 0.5 ? "Heads" : "Tails";
      setResult(coin);
      setFlipping(false);
    }, 1000);
  };

  return (
    <div className="gameContainer">
      <h2>Flip a Coin</h2>
      <div className={`coin ${flipping ? "flipping" : ""}`}>
        {result === "Heads" ? "🪙" : result === "Tails" ? "🔘" : "❔"}
      </div>
      <div className="coinResult">{result ? result : "Tap flip!"}</div>
      <button className="submitBtn" onClick={flip} disabled={flipping}>
        {flipping ? "Flipping..." : "Flip"}
      </button>
    </div>
  );
};

/* ────────────────────── Memory Match ───────────────────── */
const MemoryGame = () => {
  const symbols = ["🍎","🍌","🍇","🍓"];
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  useEffect(() => {
    const shuffled = [...symbols, ...symbols].sort(() => 0.5 - Math.random());
    setCards(shuffled.map((symbol, index) => ({ id:index, symbol, flipped:false })));
  }, []);

  const handleClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return;
    const next = [...flipped, index];
    setFlipped(next);
    if (next.length === 2) {
      const [a,b] = next;
      if (cards[a].symbol === cards[b].symbol) setMatched([...matched, a, b]);
      setTimeout(() => setFlipped([]), 800);
    }
  };

  return (
    <div className="gameContainer">
      <h2>Memory Match</h2>
      <div className="memoryBoard">
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(index) || matched.includes(index);
          return (
            <div
              key={index}
              className={`memoryCard ${isFlipped ? "flipped" : ""}`}
              onClick={() => handleClick(index)}
            >
              {isFlipped ? card.symbol : "❓"}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ────────────────────── Maze ───────────────────────────── */
const MazeGame = () => {
  const gridSize = 5;
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const move = (dir) => {
    setPosition((pos) => {
      const newX = Math.max(0, Math.min(gridSize - 1, pos.x + (dir === "right" ? 1 : dir === "left" ? -1 : 0)));
      const newY = Math.max(0, Math.min(gridSize - 1, pos.y + (dir === "down" ? 1 : dir === "up" ? -1 : 0)));
      return { x: newX, y: newY };
    });
  };

  return (
    <div className="gameContainer">
      <h2>Maze (reach the flag!)</h2>
      <div className="mazeBoard">
        {[...Array(gridSize * gridSize)].map((_, i) => {
          const x = i % gridSize;
          const y = Math.floor(i / gridSize);
          const isPlayer = x === position.x && y === position.y;
          const isGoal = x === gridSize - 1 && y === gridSize - 1;
          return (
            <div key={i} className={`mazeCell ${isPlayer ? "player" : ""} ${isGoal ? "goal" : ""}`}>
              {isPlayer ? "🧍" : isGoal ? "🏁" : ""}
            </div>
          );
        })}
      </div>
      <div className="mazeControls">
        <button onClick={() => move("up")}>⬆️</button>
        <div>
          <button onClick={() => move("left")}>⬅️</button>
          <button onClick={() => move("right")}>➡️</button>
        </div>
        <button onClick={() => move("down")}>⬇️</button>
      </div>
    </div>
  );
};

/* ────────────────────── NEW: Rock Paper Scissors ─────────────────────── */
const RPS = () => {
  const choices = ["🪨 Rock","📄 Paper","✂️ Scissors"];
  const [you, setYou] = useState(null);
  const [bot, setBot] = useState(null);
  const [result, setResult] = useState("");

  const play = (pick) => {
    const botPick = choices[Math.floor(Math.random()*3)];
    setYou(pick); setBot(botPick);
    const y = pick.slice(-1), b = botPick.slice(-1); // last char differs, but simpler rule below
    const map = { Rock: "Scissors", Paper: "Rock", Scissors: "Paper" };
    const yourWord = pick.split(" ").pop();
    const botWord = botPick.split(" ").pop();
    if (yourWord === botWord) setResult("Draw");
    else if (map[yourWord] === botWord) setResult("You win 🎉");
    else setResult("Bot wins 🤖");
  };

  return (
    <div className="gameContainer">
      <h2>Rock • Paper • Scissors</h2>
      <div className="miniGameRow">
        {choices.map((c) => (
          <button key={c} className="miniGameBtn" onClick={() => play(c)}>{c}</button>
        ))}
      </div>
      <p style={{marginTop:8}}>{you ? `You: ${you}` : "Pick one!"}</p>
      {bot && <p>Bot: {bot}</p>}
      {result && <h3 style={{marginTop:6}}>{result}</h3>}
    </div>
  );
};

/* ────────────────────── NEW: Number Guess ────────────────────────────── */
const NumberGuess = () => {
  const [target] = useState(() => Math.floor(Math.random()*100)+1);
  const [guess, setGuess] = useState("");
  const [msg, setMsg] = useState("Guess a number 1–100");
  const [tries, setTries] = useState(0);

  const submit = (e) => {
    e.preventDefault();
    const n = Number(guess);
    if (!n) return;
    setTries(tries+1);
    if (n === target) setMsg(`🎯 Correct in ${tries+1} tries!`);
    else if (n < target) setMsg("Too low 🔽");
    else setMsg("Too high 🔼");
    setGuess("");
  };

  return (
    <div className="gameContainer">
      <h2>Number Guess</h2>
      <p>{msg}</p>
      <form onSubmit={submit} style={{marginTop:10}}>
        <input
          className="name"
          type="number"
          value={guess}
          onChange={(e)=>setGuess(e.target.value)}
          placeholder="Enter a number"
          style={{maxWidth:160}}
        />
        <button className="submitBtn" type="submit">Try</button>
      </form>
    </div>
  );
};

/* ────────────────────── Contact Section + Game Hub ───────────────────── */
const Contact = () => {
  const [selectedGame, setSelectedGame] = useState(null);

  const renderGame = () => {
    switch (selectedGame) {
      case "maze":   return <MazeGame />;
      case "memory": return <MemoryGame />;
      case "tic":    return <TicTacToe />;
      case "flip":   return <FlipCoin />;
      case "rps":    return <RPS />;
      case "guess":  return <NumberGuess />;
      default:       return null;
    }
  };

  return (
    <div id="contactPage">
      {/* fun/game tiles */}
      <div id="clients">
        <h1 className="contactPageTitle">Fun Zone</h1>
        <span className="clientDesc">Tap a tile or a button to play!</span>
        <div className="clientImgs">
          <img src={Walmart}   alt="Maze Game"       className="clientImg" onClick={() => setSelectedGame("maze")} />
          <img src={Adobe}     alt="Memory Game"     className="clientImg" onClick={() => setSelectedGame("memory")} />
          <img src={Microsoft} alt="Tic Tac Toe"     className="clientImg" onClick={() => setSelectedGame("tic")} />
          <img src={Facebook}  alt="Flip Coin Game"  className="clientImg" onClick={() => setSelectedGame("flip")} />
        </div>

        {/* extra games (no new assets) */}
        <div className="miniGameRow">
          <button className="miniGameBtn" onClick={() => setSelectedGame("rps")}>🕹️ Rock-Paper-Scissors</button>
          <button className="miniGameBtn" onClick={() => setSelectedGame("guess")}>🔢 Number Guess</button>
        </div>
      </div>

      {/* contact */}
      <div id="contact">
        <h1 className="contactPageTitle">Contact Me</h1>
        <span className="contactDesc">
          Please fill out the form below to discuss any work opportunities.
        </span>

        {/* mailto (no signups/backends) */}
        <form
          className="contactForm"
          action="mailto:jashansran1969@gmail.com"
          method="POST"
          encType="text/plain"
        >
          <input type="text" className="name"  placeholder="Your name"  name="name"  required />
          <input type="email" className="email" placeholder="Your email" name="email" required />
          <textarea name="message" placeholder="Your message" rows={5} className="msg" required></textarea>
          <button type="submit" className="submitBtn">Submit</button>

          <div className="links">
            <a href="https://www.linkedin.com/in/jashan-sran-5b3142279/" target="_blank" rel="noreferrer">
              <img src={Linkdin} alt="LinkedIn" className="link" />
            </a>
            <a href="https://github.com/jashansran2581" target="_blank" rel="noreferrer">
              <img src={Github} alt="GitHub" className="link" />
            </a>
          </div>
        </form>
      </div>

      {/* modal */}
      {selectedGame && (
        <div className="gameOverlay">
          <button className="closeGame" onClick={() => setSelectedGame(null)}>✖</button>
          {renderGame()}
        </div>
      )}
    </div>
  );
};

export default Contact;
