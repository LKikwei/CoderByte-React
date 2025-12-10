import { useState } from 'react';

const styles = {
    container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    gameCard: {
        backgroundColor: '#ffffff',
        borderRadius: '24px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        maxWidth: '500px',
        width: '100%'
    },
    title: {
        fontSize: '42px',
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: '24px',
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
    },
    status: {
        fontSize: '24px',
        fontWeight: '700',
        textAlign: 'center',
        padding: '16px',
        borderRadius: '12px',
        marginBottom: '24px',
        color: '#ffffff',
        transition: 'all 0.3s ease'
    },
    board: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '12px',
        marginBottom: '24px',
        aspectRatio: '1'
    },
    square: {
        aspectRatio: '1',
        border: '3px solid #e5e7eb',
        borderRadius: '12px',
        fontSize: '48px',
        fontWeight: '800',
        transition: 'all 0.2s ease',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        outline: 'none'
    },
    resetButton: {
        width: '100%',
        padding: '16px',
        fontSize: '18px',
        fontWeight: '700',
        color: '#ffffff',
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        border: 'none',
        borderRadius: '12px',
        cursor: 'pointer',
        transition: 'transform 0.2s ease',
        boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
        outline: 'none'
    },
    instructions: {
        marginTop: '24px',
        textAlign: 'center'
    },
    instructionText: {
        fontSize: '16px',
        color: '#6b7280',
        margin: 0
    }
};

export default function TicTacToe() {
    const [board, setBoard] = useState(Array(9).fill(null));
    const [isXNext, setIsXNext] = useState(true);
    const [winner, setWinner] = useState(null);
    const [winningLine, setWinningLine] = useState([]);

    const checkWinner = (squares) => {
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6]             // Diagonals
        ];

        for (let line of lines) {
            const [a, b, c] = line;
            if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
                return { winner: squares[a], line };
            }
        }
        return { winner: null, line: [] };
    };

    const handleClick = (index) => {
        if (board[index] || winner) return;

        const newBoard = [...board];
        newBoard[index] = isXNext ? 'X' : 'O';
        setBoard(newBoard);

        const result = checkWinner(newBoard);
        if (result.winner) {
            setWinner(result.winner);
            setWinningLine(result.line);
        } else {
            setIsXNext(!isXNext);
        }
    };

    const resetGame = () => {
        setBoard(Array(9).fill(null));
        setIsXNext(true);
        setWinner(null);
        setWinningLine([]);
    };

    const isDraw = !winner && board.every(square => square !== null);

    const getStatus = () => {
        if (winner) return `Winner: ${winner}! 🎉`;
        if (isDraw) return "It's a Draw! 🤝";
        return `Next Player: ${isXNext ? 'X' : 'O'}`;
    };

    const Square = ({ value, onClick, isWinning }) => (
        <button
            onClick={onClick}
            style={{
                ...styles.square,
                backgroundColor: isWinning ? '#fbbf24' : (value ? '#f3f4f6' : '#ffffff'),
                color: value === 'X' ? '#3b82f6' : '#ef4444',
                transform: value ? 'scale(1)' : 'scale(0.95)',
                cursor: value || winner ? 'not-allowed' : 'pointer'
            }}
        >
            {value}
        </button>
    );

    return (
        <div style={styles.container}>
            <div style={styles.gameCard}>
                <h1 style={styles.title}>Claude Tic Tac Toe</h1>

                <div style={{
                    ...styles.status,
                    backgroundColor: winner ? '#10b981' : isDraw ? '#f59e0b' : '#3b82f6'
                }}>
                    {getStatus()}
                </div>

                <div style={styles.board}>
                    {board.map((value, index) => (
                        <Square
                            key={index}
                            value={value}
                            onClick={() => handleClick(index)}
                            isWinning={winningLine.includes(index)}
                        />
                    ))}
                </div>

                <button onClick={resetGame} style={styles.resetButton}>
                    New Game
                </button>

                <div style={styles.instructions}>
                    <p style={styles.instructionText}>
                        <span style={{ color: '#3b82f6', fontWeight: 'bold' }}>Player 1: X</span>
                        {' vs '}
                        <span style={{ color: '#ef4444', fontWeight: 'bold' }}>Player 2: O</span>
                    </p>
                </div>
            </div>
        </div>
    );
};