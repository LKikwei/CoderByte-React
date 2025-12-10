// ============================================
// CONTEXT SETUP

import { createContext, useContext, useState } from "react";

// ============================================
const UserContext = createContext();

const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error("useUser must be used within UserProvider");
    }

    return context;
};

const UserProvider = ({ children }) => {
    const [username, setUsername] = useState("John Doe");
    const [email, setEmail] = useState("john@example.com");
    const [theme, setTheme] = useState("light");

    const updateProfile = (newUsername, newEmail) => {
        setEmail(newEmail);
        setUsername(newUsername);
    };

    const toggleTheme = () => {
        setTheme(prev => prev === "light" ? "dark" : "light");
    };

    const resetProfile = () => {
        setUsername('John Doe');
        setEmail('john@example.com');
        setTheme('light');
    };

    return (
        <UserContext.Provider value={{
            username,
            email,
            theme,
            updateProfile,
            toggleTheme,
            resetProfile
        }}>
            {children}
        </UserContext.Provider>
    )
};

// ============================================
// COMPONENTS
// ============================================

const Header = () => {
    const { username, theme } = useUser();

    return (
        <header style={{
            ...styles.header,
            backgroundColor: theme === 'light' ? '#667eea' : '#1f2937',
            color: theme === 'light' ? '#ffffff' : '#f3f4f6'
        }}>
            <h1 style={styles.headerTitle}>Welcome, {username}! 👋</h1>
            <ResetButton />
        </header>
    );
};

const ResetButton = () => {
    const { resetProfile } = useUser();

    return (
        <button onClick={resetProfile} style={styles.resetBtn}>
            Reset Profile
        </button>
    );
};

const SettingsPage = () => {
    return (
        <div style={styles.page}>
            <h2 style={styles.pageTitle}>Settings</h2>
            <SettingsPanel />
        </div>
    );
};

const SettingsPanel = () => {
    return (
        <div style={styles.panel}>
            <ThemeToggle />
        </div>
    );
};

const ThemeToggle = () => {
    const { theme, toggleTheme } = useUser();

    return (
        <div style={styles.themeToggle}>
            <span style={styles.label}>Theme:</span>
            <button onClick={toggleTheme} style={styles.themeBtn}>
                {theme === 'light' ? '🌙 Switch to Dark' : '☀️ Switch to Light'}
            </button>
            <span style={styles.currentTheme}>Current: {theme}</span>
        </div>
    );
};

const ProfilePage = () => {
    return (
        <div style={styles.page}>
            <h2 style={styles.pageTitle}>Profile</h2>
            <ProfileSection />
        </div>
    );
};

const ProfileSection = () => {
    return (
        <div style={styles.section}>
            <ProfileDisplay />
            <ProfileForm />
        </div>
    );
};

const ProfileDisplay = () => {
    const { username, email, theme } = useUser();

    return (
        <div style={{
            ...styles.card,
            backgroundColor: theme === 'light' ? '#f9fafb' : '#374151',
            color: theme === 'light' ? '#1f2937' : '#f3f4f6'
        }}>
            <h3 style={styles.cardTitle}>Current Profile</h3>
            <div style={styles.info}>
                <p><strong>Username:</strong> {username}</p>
                <p><strong>Email:</strong> {email}</p>
            </div>
        </div>
    );
};

const ProfileForm = () => {
    const { username, email, updateProfile, theme } = useUser();
    const [newUsername, setNewUsername] = useState(username);
    const [newEmail, setNewEmail] = useState(email);
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};

        if (!newUsername.trim()) {
            newErrors.username = "Username is required";
        } else if (newUsername.length < 3) {
            newErrors.username = "Username must be at least 3 characters";
        }

        if (!newEmail.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(newEmail)) {
            newErrors.email = 'Email is invalid';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (validate()) {
            updateProfile(newUsername, newEmail);
            alert('Profile updated successfully! ✅');
        }
    };

    return (
        <div style={{
            ...styles.card,
            backgroundColor: theme === 'light' ? '#ffffff' : '#1f2937',
            color: theme === 'light' ? '#1f2937' : '#f3f4f6'
        }}>
            <h3 style={styles.cardTitle}>Update Profile</h3>
            <div style={styles.formContainer}>
                <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Username:</label>
                    <input
                        type="text"
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        style={{
                            ...styles.input,
                            backgroundColor: theme === 'light' ? '#ffffff' : '#374151',
                            color: theme === 'light' ? '#1f2937' : '#f3f4f6',
                            borderColor: errors.username ? '#ef4444' : '#d1d5db'
                        }}
                    />
                    {errors.username && (
                        <span style={styles.error}>{errors.username}</span>
                    )}
                </div>

                <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Email:</label>
                    <input
                        type="email"
                        value={newEmail}
                        onChange={(e) => setNewEmail(e.target.value)}
                        style={{
                            ...styles.input,
                            backgroundColor: theme === 'light' ? '#ffffff' : '#374151',
                            color: theme === 'light' ? '#1f2937' : '#f3f4f6',
                            borderColor: errors.email ? '#ef4444' : '#d1d5db'
                        }}
                    />
                    {errors.email && (
                        <span style={styles.error}>{errors.email}</span>
                    )}
                </div>

                <button onClick={handleSubmit} style={styles.submitBtn}>
                    Update Profile
                </button>
            </div>
        </div>
    );
};

const App = () => {
    const { theme } = useUser();

    return (
        <div style={{
            ...styles.container,
            backgroundColor: theme === 'light' ? '#f3f4f6' : '#111827',
            color: theme === 'light' ? '#1f2937' : '#f3f4f6'
        }}>
            <Header />
            <div style={styles.content}>
                <SettingsPage />
                <ProfilePage />
            </div>
        </div>
    );
}

// Wrap App with Provider
export const AppWithProvider = () => {
    return (
        <UserProvider>
            <App />
        </UserProvider>
    );
}
// ============================================
// STYLES
// ============================================

const styles = {
    container: {
        minHeight: '100vh',
        transition: 'all 0.3s ease',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    header: {
        padding: '24px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
    },
    headerTitle: {
        margin: 0,
        fontSize: '28px',
        fontWeight: '700'
    },
    resetBtn: {
        padding: '8px 16px',
        backgroundColor: 'rgba(255,255,255,0.2)',
        color: '#ffffff',
        border: '1px solid rgba(255,255,255,0.3)',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
        transition: 'all 0.2s ease'
    },
    content: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '40px 20px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px'
    },
    page: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
    },
    pageTitle: {
        fontSize: '24px',
        fontWeight: '700',
        marginBottom: '8px'
    },
    panel: {
        padding: '20px',
        backgroundColor: 'rgba(102, 126, 234, 0.1)',
        borderRadius: '12px',
        border: '1px solid rgba(102, 126, 234, 0.2)'
    },
    section: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
    },
    card: {
        padding: '24px',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        transition: 'all 0.3s ease'
    },
    cardTitle: {
        fontSize: '18px',
        fontWeight: '600',
        marginBottom: '16px',
        marginTop: 0
    },
    info: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
    },
    themeToggle: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        flexWrap: 'wrap'
    },
    label: {
        fontWeight: '600',
        fontSize: '16px'
    },
    themeBtn: {
        padding: '10px 20px',
        backgroundColor: '#667eea',
        color: '#ffffff',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
        transition: 'all 0.2s ease'
    },
    currentTheme: {
        fontSize: '14px',
        fontStyle: 'italic',
        color: '#6b7280'
    },
    formContainer: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
    },
    formGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
    },
    formLabel: {
        fontSize: '14px',
        fontWeight: '600'
    },
    input: {
        padding: '10px',
        borderRadius: '8px',
        border: '2px solid',
        fontSize: '14px',
        outline: 'none',
        transition: 'border-color 0.2s ease'
    },
    error: {
        color: '#ef4444',
        fontSize: '12px',
        fontWeight: '500'
    },
    submitBtn: {
        padding: '12px',
        backgroundColor: '#10b981',
        color: '#ffffff',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: '600',
        transition: 'all 0.2s ease',
        marginTop: '8px'
    }
};