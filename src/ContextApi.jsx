import { createContext, useContext, useState } from "react";

const ValueContext = createContext();

const ValueProvider = ({ children }) => {
    // 1. Centralized State (The shared value)
    const [count, setCount] = useState(0);

    // 2. Value to pass to consumers (count and the setter)
    const contextValue = { count, setCount };

    return (
        <ValueContext.Provider value={contextValue}>
            {children}
        </ValueContext.Provider>
    );
};

const ConsumerUpdater = () => {
    const buttonStyle = {
        padding: '10px 20px',
        fontSize: '16px',
        cursor: 'pointer',
        backgroundColor: '#4CAF50',
        color: 'white',
        border: 'none',
        borderRadius: '5px'
    };

    // Access the setter function from the context
    const { setCount } = useContext(ValueContext);

    const handleIncrement = () => {
        setCount(prevCount => prevCount + 1);
    };

    return (
        <div>
            <h3>Component A: Updater</h3>
            <button style={buttonStyle} onClick={handleIncrement}>
                Increment Shared Count
            </button>
        </div>
    );
};

const CountDisplay = () => {
    const displayStyle = {
        fontSize: '24px',
        fontWeight: 'bold',
        margin: '20px 0',
        color: '#007BFF'
    };

    const { count } = useContext(ValueContext);

    return (
        <div>
            <h3>Component B: Display</h3>
            <p style={displayStyle}>
                Shared Count: {count}
            </p>
        </div>
    );
};

const ParentComponent = () => {
    const appStyle = {
        textAlign: 'center',
        padding: '40px',
        border: '2px solid #ddd',
        borderRadius: '10px',
        maxWidth: '600px',
        margin: '50px auto'
    };

    return (
        <ValueProvider>
            <div style={appStyle}>
                <h2>Context API State Sharing Example</h2>
                {/* <hr /> */}

                {/* These two components share the state managed by ValueProvider */}
                <ConsumerUpdater />
                {/* <hr /> */}
                <CountDisplay />
            </div>
        </ValueProvider>
    );
};

export default ParentComponent;