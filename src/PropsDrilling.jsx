import { createContext, useContext, useState } from 'react';

// ============================================
// WITH PROP DRILLING (The Problem)
// ============================================

const WithPropDrilling = () => {
    const [theme, setTheme] = useState('light');

    return (
        <div style={styles.section}>
            <h2 style={styles.sectionTitle}>❌ With Prop Drilling</h2>
            <p style={styles.description}>
                Theme must be passed through every component, even those that don't use it
            </p>
            <Layout theme={theme} setTheme={setTheme} />
        </div>
    );
};

// Layout doesn't use theme, but must pass it down
const Layout = ({ theme, setTheme }) => {
    return (
        <div style={getThemedStyle(theme)}>
            <Sidebar theme={theme} setTheme={setTheme} />
            <MainContent theme={theme} />
        </div>
    );
};

// Sidebar doesn't use theme, but must pass it down
const Sidebar = ({ theme, setTheme }) => {
    return (
        <div style={styles.sidebar}>
            <Navigation theme={theme} setTheme={setTheme} />
        </div>
    );
};

// Navigation doesn't use theme, but must pass it down
const Navigation = ({ theme, setTheme }) => {
    return (
        <div style={styles.navigation}>
            <ThemeToggleButton theme={theme} setTheme={setTheme} />
        </div>
    );
};

// Finally! This component actually uses theme
const ThemeToggleButton = ({ theme, setTheme }) => {
    return (
        <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            style={styles.button}
        >
            Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
    );
};

// MainContent uses theme
const MainContent = ({ theme }) => {
    return (
        <div style={styles.mainContent}>
            <p style={{ color: theme === 'light' ? '#000' : '#fff' }}>
                Current theme: <strong>{theme}</strong>
            </p>
        </div>
    );
};

// ============================================
// WITH CONTEXT API (The Solution)
// ============================================

const ThemeContext = createContext();

const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
};

const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState('light');

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

const WithContext = () => {
    return (
        <ThemeProvider>
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>✅ With Context API</h2>
                <p style={styles.description}>
                    Components access theme directly without prop drilling
                </p>
                <LayoutContext />
            </div>
        </ThemeProvider>
    );
};

// Layout doesn't need theme props anymore!
const LayoutContext = () => {
    const { theme } = useTheme();
    return (
        <div style={getThemedStyle(theme)}>
            <SidebarContext />
            <MainContentContext />
        </div>
    );
};

// Sidebar doesn't need theme props anymore!
const SidebarContext = () => {
    return (
        <div style={styles.sidebar}>
            <NavigationContext />
        </div>
    );
};

// Navigation doesn't need theme props anymore!
const NavigationContext = () => {
    return (
        <div style={styles.navigation}>
            <ThemeToggleButtonContext />
        </div>
    );
};

// This component grabs theme directly from Context
const ThemeToggleButtonContext = () => {
    const { theme, setTheme } = useTheme();

    return (
        <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            style={styles.button}
        >
            Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
    );
};

// This component grabs theme directly from Context
const MainContentContext = () => {
    const { theme } = useTheme();

    return (
        <div style={styles.mainContent}>
            <p style={{ color: theme === 'light' ? '#000' : '#fff' }}>
                Current theme: <strong>{theme}</strong>
            </p>
        </div>
    );
};

// ============================================
// MAIN APP
// ============================================

export default function PropsDrilling() {
    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Prop Drilling vs Context API</h1>

            <div style={styles.comparison}>
                <WithPropDrilling />
                <WithContext />
            </div>

            <div style={styles.explanation}>
                <h3 style={styles.explanationTitle}>Key Difference:</h3>
                <ul style={styles.list}>
                    <li style={styles.listItem}>
                        <strong>Left (Prop Drilling):</strong> Layout, Sidebar, and Navigation must all receive and pass down theme props, even though they don't use them.
                    </li>
                    <li style={styles.listItem}>
                        <strong>Right (Context API):</strong> Only the components that actually need the theme (ThemeToggleButton and MainContent) access it directly via useTheme().
                    </li>
                </ul>
            </div>
        </div>
    );
}

// Helper function
const getThemedStyle = (theme) => ({
    ...styles.layout,
    backgroundColor: theme === 'light' ? '#ffffff' : '#1f2937',
    border: `2px solid ${theme === 'light' ? '#e5e7eb' : '#4b5563'}`
});

// Styles
const styles = {
    container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '40px 20px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    title: {
        fontSize: '36px',
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: '40px',
        color: '#ffffff',
        textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
    },
    comparison: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px',
        maxWidth: '1200px',
        margin: '0 auto 40px'
    },
    section: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
    },
    sectionTitle: {
        fontSize: '24px',
        fontWeight: '700',
        marginBottom: '12px',
        color: '#1f2937'
    },
    description: {
        fontSize: '14px',
        color: '#6b7280',
        marginBottom: '20px',
        fontStyle: 'italic'
    },
    layout: {
        borderRadius: '12px',
        padding: '20px',
        minHeight: '200px',
        transition: 'all 0.3s ease'
    },
    sidebar: {
        marginBottom: '16px'
    },
    navigation: {
        marginBottom: '12px'
    },
    mainContent: {
        padding: '16px',
        borderRadius: '8px',
        backgroundColor: 'rgba(0,0,0,0.05)'
    },
    button: {
        padding: '10px 20px',
        fontSize: '14px',
        fontWeight: '600',
        color: '#ffffff',
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'transform 0.2s ease',
        boxShadow: '0 2px 8px rgba(102, 126, 234, 0.4)'
    },
    explanation: {
        maxWidth: '800px',
        margin: '0 auto',
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
    },
    explanationTitle: {
        fontSize: '20px',
        fontWeight: '700',
        marginBottom: '16px',
        color: '#1f2937'
    },
    list: {
        listStyle: 'none',
        padding: 0,
        margin: 0
    },
    listItem: {
        padding: '12px',
        marginBottom: '12px',
        backgroundColor: '#f3f4f6',
        borderRadius: '8px',
        color: '#374151',
        lineHeight: '1.6'
    }
};