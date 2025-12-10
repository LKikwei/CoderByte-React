import { useState } from 'react';

export default function ListManager() {
    const [inputValue, setInputValue] = useState('');
    const [items, setItems] = useState([]);

    const handleAddItem = () => {
        if (inputValue.trim()) {
            const newItem = {
                id: Date.now(),
                text: inputValue.trim()
            };
            setItems([...items, newItem]);
            setInputValue('');
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleAddItem();
        }
    };

    const handleDelete = (id) => {
        setItems(items.filter(item => item.id !== id));
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h1 style={styles.title}>📝 My List</h1>

                {/* Input Section */}
                <div style={styles.inputSection}>
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyPress}
                        placeholder="Enter a new item..."
                        style={styles.input}
                    />
                    <button onClick={handleAddItem} style={styles.addButton}>
                        Add Item
                    </button>
                </div>

                {/* Items List */}
                <div style={styles.listSection}>
                    {items.length === 0 ? (
                        <div style={styles.emptyState}>
                            <p style={styles.emptyText}>No items yet. Add your first item above! 👆</p>
                        </div>
                    ) : (
                        <div style={styles.itemsList}>
                            {items.map((item, index) => (
                                <div key={item.id} style={styles.itemCard}>
                                    <div style={styles.itemContent}>
                                        <span style={styles.itemNumber}>{index + 1}.</span>
                                        <span style={styles.itemText}>{item.text}</span>
                                    </div>
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        style={styles.deleteButton}
                                        title="Delete item"
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Counter */}
                {items.length > 0 && (
                    <div style={styles.counter}>
                        Total Items: <strong>{items.length}</strong>
                    </div>
                )}
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '40px 20px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    card: {
        width: '100%',
        maxWidth: '600px',
        backgroundColor: '#ffffff',
        borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        padding: '40px',
        overflow: 'hidden'
    },
    title: {
        fontSize: '36px',
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: '32px',
        marginTop: 0,
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
    },
    inputSection: {
        display: 'flex',
        gap: '12px',
        marginBottom: '32px'
    },
    input: {
        flex: 1,
        padding: '14px 16px',
        fontSize: '16px',
        border: '2px solid #e5e7eb',
        borderRadius: '12px',
        outline: 'none',
        transition: 'border-color 0.2s ease',
        backgroundColor: '#f9fafb'
    },
    addButton: {
        padding: '14px 28px',
        backgroundColor: '#667eea',
        color: '#ffffff',
        border: 'none',
        borderRadius: '12px',
        fontSize: '16px',
        fontWeight: '700',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
        whiteSpace: 'nowrap'
    },
    listSection: {
        marginBottom: '24px'
    },
    emptyState: {
        textAlign: 'center',
        padding: '60px 20px',
        backgroundColor: '#f9fafb',
        borderRadius: '12px',
        border: '2px dashed #d1d5db'
    },
    emptyText: {
        margin: 0,
        color: '#6b7280',
        fontSize: '16px'
    },
    itemsList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
    },
    itemCard: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 20px',
        backgroundColor: '#f9fafb',
        borderRadius: '12px',
        border: '1px solid #e5e7eb',
        transition: 'all 0.2s ease'
    },
    itemContent: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        flex: 1,
        minWidth: 0
    },
    itemNumber: {
        fontSize: '16px',
        fontWeight: '700',
        color: '#667eea',
        flexShrink: 0
    },
    itemText: {
        fontSize: '16px',
        color: '#1f2937',
        wordBreak: 'break-word'
    },
    deleteButton: {
        width: '32px',
        height: '32px',
        backgroundColor: '#fee2e2',
        color: '#ef4444',
        border: 'none',
        borderRadius: '8px',
        fontSize: '18px',
        fontWeight: '700',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
    },
    counter: {
        textAlign: 'center',
        padding: '16px',
        backgroundColor: '#f0fdf4',
        borderRadius: '12px',
        color: '#166534',
        fontSize: '16px',
        fontWeight: '500'
    }
};