import { useState } from "react"

function App() {

  const [board, setBoard]= useState(Array(9).fill(null));

  const [isXTurn, setIsXTurn]=useState(true);
  
  const winningCombinations = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6],
  ];

  function getWinner(squares){
    for (let combination of winningCombinations) {
      const [a,b,c] = combination;

      if (
        squares[a] && squares[a] === squares[b] && squares[a] === squares[c]
      ) {
        return squares[a];
      }
    }
    return null;

  }

  function handleSquareClick (index) {
    if (board[index] || getWinner(board)) return;

    const updatedBoard = [...board];
    updatedBoard[index] = isXTurn ? 'X' : 'O';
    setBoard(updatedBoard);
    setIsXTurn(!isXTurn);
  }

  function gameStatus() {
    const winner = getWinner(board);
    if (winner) { return `Winner: ${winner}`;
    } else if (board.every((square) => square !== null)) {
      return "It's a draw!";
    } else {
      return `Next player: ${isXTurn ? 'X' : 'O'}`;
    }
  }

  function  resetGame() {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">

      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl">

        <h1 className="text-4xl sm:text-5xl font-semibold text-white mb-6 text-center">
          Tic Tac
        </h1>
        <div className={`text-center mb-6 ${getWinner(board)?"text-xl sm:text-2xl font-bold text-green-400 animate-bounce":"text-lg sm:text-xl text-white"}`}>{gameStatus()}</div>
        <div className="grid grid-cols-3 gap-2 sm:gap-3 rounded-xl overflow-hidden mb-6">
          {board.map((square, index) => (
            <button 
              key={index} 
              onClick={() => handleSquareClick(index)}
              className={`w-full aspect-square sm:aspect-[1/1] bg-gray-800 rounded-md text-4xl sm:text-6xl font-light transition-colors duration-200 hover:bg-gray-700 ${
                square === "X" ? "text-white" : "text-slate-400"
              }`}
              
            >
              {square}
            </button>
          ))}
        </div>
        <button className="w-full py-3 text-base sm:text-lg text-white border rounded-xl hover:bg-gray-50 hover:text-gray-800 transition-colors duration-200" onClick={resetGame}>NEW GAME</button>
        <div></div>
      </div>
      
    </div>
  )
}

export default App
