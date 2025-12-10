import { createContext, useContext, useState } from 'react';

// Create a Context for sharing state
const CounterContext = createContext();

// Custom hook to use the counter context
const useCounter = () => {
    const context = useContext(CounterContext);
    if (!context) {
        throw new Error('useCounter must be used within CounterProvider');
    }
    return context;
};

// Provider component that wraps the app and provides shared state
const CounterProvider = ({ children }) => {
    const [count, setCount] = useState(0);

    const increment = () => setCount(prev => prev + 1);
    const decrement = () => setCount(prev => prev - 1);
    const reset = () => setCount(0);

    return (
        <CounterContext.Provider value={{ count, increment, decrement, reset }}>
            {children}
        </CounterContext.Provider>
    );
};

// Component that updates the shared value
const CounterControls = () => {
    const { increment, decrement, reset } = useCounter();

    return (
        <div style={styles.controlPanel}>
            <h2 style={styles.heading}>Control Panel</h2>
            <div style={styles.buttonContainer}>
                <button
                    onClick={increment}
                    style={{ ...styles.button, ...styles.incrementButton }}
                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                    ▲ Increment
                </button>
                <button
                    onClick={decrement}
                    style={{ ...styles.button, ...styles.decrementButton }}
                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                    ▼ Decrement
                </button>
                <button
                    onClick={reset}
                    style={{ ...styles.button, ...styles.resetButton }}
                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                    ↻ Reset
                </button>
            </div>
        </div>
    );
};

// Component that displays the shared value
const CounterDisplay = () => {
    const { count } = useCounter();

    return (
        <div style={styles.displayPanel}>
            <h2 style={styles.heading}>Current Count</h2>
            <div style={styles.countDisplay}>
                <div style={{
                    ...styles.countNumber,
                    color: count > 0 ? '#10b981' : count < 0 ? '#ef4444' : '#3b82f6'
                }}>
                    {count}
                </div>
            </div>
            <p style={styles.description}>
                This value is shared via Context API
            </p>
        </div>
    );
};

// Main App component
export default function App() {
    return (
        <CounterProvider>
            <div style={styles.container}>
                <div style={styles.content}>
                    <h1 style={styles.title}>React Context API Demo</h1>
                    <CounterControls />
                    <CounterDisplay />
                </div>
            </div>
        </CounterProvider>
    );
};

// Custom styles object
const styles = {
    container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '40px 20px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    content: {
        maxWidth: '600px',
        margin: '0 auto'
    },
    title: {
        fontSize: '36px',
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: '40px',
        color: '#ffffff',
        textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
        letterSpacing: '-0.5px'
    },
    controlPanel: {
        background: 'linear-gradient(145deg, #ffffff, #f0f0f0)',
        borderRadius: '20px',
        padding: '30px',
        marginBottom: '30px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        border: '1px solid rgba(255,255,255,0.8)'
    },
    displayPanel: {
        background: 'linear-gradient(145deg, #ffffff, #f0f0f0)',
        borderRadius: '20px',
        padding: '30px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        border: '1px solid rgba(255,255,255,0.8)'
    },
    heading: {
        fontSize: '22px',
        fontWeight: '600',
        marginBottom: '20px',
        color: '#1f2937',
        letterSpacing: '-0.3px'
    },
    buttonContainer: {
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap'
    },
    button: {
        padding: '12px 24px',
        fontSize: '16px',
        fontWeight: '600',
        border: 'none',
        borderRadius: '12px',
        cursor: 'pointer',
        color: '#ffffff',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        outline: 'none'
    },
    incrementButton: {
        background: 'linear-gradient(135deg, #10b981, #059669)'
    },
    decrementButton: {
        background: 'linear-gradient(135deg, #ef4444, #dc2626)'
    },
    resetButton: {
        background: 'linear-gradient(135deg, #6b7280, #4b5563)'
    },
    countDisplay: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
    },
    countNumber: {
        fontSize: '80px',
        fontWeight: '800',
        textShadow: '2px 2px 8px rgba(0,0,0,0.1)',
        transition: 'color 0.3s ease'
    },
    description: {
        textAlign: 'center',
        color: '#6b7280',
        fontSize: '14px',
        marginTop: '20px',
        fontStyle: 'italic'
    }
};