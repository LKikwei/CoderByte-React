import { useState } from "react";

const calculateWinner = (squares) => {
    // All possible winning line combinations
    const lines = [
        [0, 1, 2], // Top row
        [3, 4, 5], // Middle row
        [6, 7, 8], // Bottom row
        [0, 3, 6], // Left column
        [1, 4, 7], // Middle column
        [2, 5, 8], // Right column
        [0, 4, 8], // Diagonal top-left to bottom-right
        [2, 4, 6], // Diagonal top-right to bottom-left
    ];

    for (let i = 0; i < lines.length; i++) {
        const [a, b, c] = lines[i];

        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a];
        }
    }
    return null; // Returns null if no winner
};

// The Square component
const Square = ({ value, onClick }) => {
    const squareStyle = {
        background: '#fff',
        border: '1px solid #999',
        float: 'left',
        fontSize: '50px',
        fontWeight: 'bold',
        lineHeight: '68px',
        height: '68px',
        marginRight: '-1px',
        marginTop: '-1px',
        padding: '0',
        textAlign: 'center',
        width: '68px',
    };

    return (
        <button style={squareStyle} onClick={(event) => onClick(event)}>
            {value}
        </button>
    );
};

export const Game = () => {
    const boardStyle = {
        border: '4px solid #3498db',
        width: '209px',
        height: '209px',
        margin: '30px auto',
        display: 'flex',
        flexWrap: 'wrap',
    };

    const statusStyle = {
        fontSize: '24px',
        fontWeight: 'bold',
        marginBottom: '10px',
        color: '#34495e',
    };

    // 1. State: The board, represented as an array of 9 nulls initially
    const [squares, setSquares] = useState(Array(9).fill(null));
    // 2. State: Tracks whose turn it is (true for X, false for O)
    const [xIsNext, setXIsNext] = useState(true);

    // Calculate winner and check for draw
    const winner = calculateWinner(squares);
    const isDraw = !winner && squares.every(square => square !== null);

    // Handler function for a square click
    const handleClick = (i) => {
        console.log(`Clicked value: ${i}`);
        // If the game is won or the square is already filled, ignore the click
        if (winner || squares[i]) {
            return;
        }

        // Create a copy of the board array for immutability
        const newSquares = squares.slice();

        // Place 'X' or 'O' based on whose turn it is
        newSquares[i] = xIsNext ? 'X' : 'O';

        // Update state
        setSquares(newSquares);
        setXIsNext(!xIsNext); // Toggle turn
    };

    // Determine status message
    let status;
    if (winner) {
        status = `🏆 Winner: ${winner}`;
    } else if (isDraw) {
        status = `🤝 Draw!`;
    } else {
        status = `Next player: ${xIsNext ? 'X' : 'O'}`;
    }

    // Function to restart the game
    const handleRestart = () => {
        setSquares(Array(9).fill(null));
        setXIsNext(true);
    };

    // Render the 3x3 board
    const renderSquare = (index) => {
        return (
            <Square
                key={index}
                value={squares[index]}
                onClick={() => handleClick(index)}
            />
        );
    };

    return (
        <div style={{ textAlign: 'center', fontFamily: 'Arial, sans-serif' }}>
            <h1>Gemini Tic-Tac-Toe</h1>

            <div style={statusStyle}>{status}</div>

            <div style={boardStyle}>
                {/* Loop through 9 squares to render the board */}
                {squares.map((value, index) => renderSquare(index))}
            </div>

            {(winner || isDraw) && (
                <button
                    onClick={() => handleRestart()}
                    style={{ padding: '10px 20px', fontSize: '18px', marginTop: '20px', cursor: 'pointer', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '5px' }}
                >
                    Start New Game
                </button>
            )}
        </div>
    );
}
