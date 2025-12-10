import { createContext, useContext, useState } from "react";

export const LCounter = () => {
    const [counter, setCounter] = useState(0);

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

    const increment = () => setCounter(prev => prev + 1);
    const decrement = () => setCounter(prev => prev - 1);

    // Create a Context
    const CounterContext = createContext();
    // Create a provider
    const CounterProvider = useContext(CounterContext);
    // Create a controls component - Plus and Minus
    const ControlPanel = () => {
        return (
            <div style={styles.buttonContainer}>
                <button style={{ ...styles.button, ...styles.incrementButton }} onClick={() => increment()}>
                    Increment
                </button>
                <button style={{ ...styles.button, ...styles.decrementButton }} onClick={() => decrement()}>
                    Decrement
                </button>
            </div>
        );
    };

    // Display Component
    const DisplayPanel = () => {
        return (
            <div style={styles.displayPanel}>
                <div style={styles.countNumber}>
                    <div style={{
                        ...styles.countNumber,
                        // color: count > 0 ? '#10b981' : count < 0 ? '#ef4444' : '#3b82f6'
                    }}>
                        {counter}
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div style={styles.container}>
            <div style={styles.content}>
                <div style={styles.controlPanel}>
                    <ControlPanel />
                    <DisplayPanel />
                </div>
            </div>
        </div>
    )
};