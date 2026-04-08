import { useState } from "react";

function App() {
  // options
  const choices = ["Rock", "Paper", "Scissors"];

  // states
  const [playerChoice, setPlayerChoice] = useState("");
  const [compChoice, setCompChoice] = useState("");
  const [result, setResult] = useState("");
  const [round, setRound] = useState(0);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState([]);

  // game function
  const playGame = (choice) => {
    const computer =
      choices[Math.floor(Math.random() * choices.length)];

    setPlayerChoice(choice);
    setCompChoice(computer);

    let res = "";

    if (choice === computer) {
      res = "Draw";
      setStreak(0);
    } else if (
      (choice === "Rock" && computer === "Scissors") ||
      (choice === "Paper" && computer === "Rock") ||
      (choice === "Scissors" && computer === "Paper")
    ) {
      res = "You Win";
      setStreak(streak + 1);
    } else {
      res = "Computer Wins";
      setStreak(0);
    }

    setResult(res);
    setRound(round + 1);

    setHistory([
      ...history,
      "Round " +
        (round + 1) +
        ": You - " +
        choice +
        ", Computer - " +
        computer +
        " -> " +
        res,
    ]);
  };

  // reset
  const resetGame = () => {
    setPlayerChoice("");
    setCompChoice("");
    setResult("");
    setRound(0);
    setStreak(0);
    setHistory([]);
  };

  return (
    <div>
      <h1>Rock Paper Scissors</h1>

      <button onClick={() => playGame("Rock")}> 🪨 Rock</button>
      <button onClick={() => playGame("Paper")}> 📄 Paper</button>
      <button onClick={() => playGame("Scissors")}> ✂️ Scissors</button>

      <p>Result: {result}</p>

      <p>Your Choice: {playerChoice}</p>
      <p>Computer Choice: {compChoice}</p>

      <p>Rounds: {round}</p>
      <p>Streak: {streak}</p>

      <button onClick={resetGame}>Reset</button>

      <p>History:</p>
      <ul>
        {history.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;