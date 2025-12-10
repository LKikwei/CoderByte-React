import { useState } from "react";

export const PhoneBook = () => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [contacts, setContacts] = useState([]);
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};

        if (!name.trim()) {
            newErrors.name = 'Name is required';
        } else if (name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        if (!phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
            newErrors.phone = 'Please enter a valid 10-digit phone number';
        }

        // Check for duplicate names
        if (contacts.some(contact => contact.name.toLowerCase() === name.trim().toLowerCase())) {
            newErrors.name = 'This contact already exists';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (validateForm()) {
            const newContact = {
                id: Date.now(),
                name: name.trim(),
                phone: phone.trim()
            };

            setContacts([...contacts, newContact]);
            setName('');
            setPhone('');
            setErrors({});
        }
    };

    const handleDelete = (id) => {
        setContacts(contacts.filter(contact => contact.id !== id));
    };

    const formatPhoneNumber = (phoneNumber) => {
        const cleaned = phoneNumber.replace(/\D/g, '');
        const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
        if (match) {
            return `(${match[1]}) ${match[2]}-${match[3]}`;
        }
        return phoneNumber;
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h1 style={styles.title}>📞 Phone Book</h1>

                {/* Form */}
                <div style={styles.formSection}>
                    <h2 style={styles.sectionTitle}>Add New Contact</h2>

                    <div style={styles.formGrid}>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter name"
                                style={{
                                    ...styles.input,
                                    borderColor: errors.name ? '#ef4444' : '#d1d5db'
                                }}
                            />
                            {errors.name && (
                                <span style={styles.error}>{errors.name}</span>
                            )}
                        </div>

                        <div style={styles.formGroup}>
                            <label style={styles.label}>Phone Number</label>
                            <input
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="123-456-7890"
                                style={{
                                    ...styles.input,
                                    borderColor: errors.phone ? '#ef4444' : '#d1d5db'
                                }}
                            />
                            {errors.phone && (
                                <span style={styles.error}>{errors.phone}</span>
                            )}
                        </div>
                    </div>

                    <button onClick={handleSubmit} style={styles.submitButton}>
                        Add Contact
                    </button>
                </div>

                {/* Contacts List */}
                <div style={styles.listSection}>
                    <div style={styles.listHeader}>
                        <h2 style={styles.sectionTitle}>Contacts ({contacts.length})</h2>
                    </div>

                    {contacts.length === 0 ? (
                        <div style={styles.emptyState}>
                            <p style={styles.emptyText}>No contacts yet. Add your first contact above! 👆</p>
                        </div>
                    ) : (
                        <div style={styles.contactsList}>
                            {contacts.map((contact) => (
                                <div key={contact.id} style={styles.contactCard}>
                                    <div style={styles.contactInfo}>
                                        <div style={styles.avatarCircle}>
                                            {contact.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div style={styles.contactDetails}>
                                            <h3 style={styles.contactName}>{contact.name}</h3>
                                            <p style={styles.contactPhone}>
                                                {formatPhoneNumber(contact.phone)}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleDelete(contact.id)}
                                        style={styles.deleteButton}
                                        title="Delete contact"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '40px 20px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    card: {
        maxWidth: '800px',
        margin: '0 auto',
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
    formSection: {
        backgroundColor: '#f9fafb',
        borderRadius: '16px',
        padding: '24px',
        marginBottom: '32px'
    },
    sectionTitle: {
        fontSize: '20px',
        fontWeight: '700',
        marginBottom: '20px',
        marginTop: 0,
        color: '#1f2937'
    },
    formGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '20px'
    },
    formGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
    },
    label: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#374151'
    },
    input: {
        padding: '12px',
        borderRadius: '10px',
        border: '2px solid',
        fontSize: '15px',
        outline: 'none',
        transition: 'border-color 0.2s ease',
        backgroundColor: '#ffffff'
    },
    error: {
        color: '#ef4444',
        fontSize: '13px',
        fontWeight: '500'
    },
    submitButton: {
        width: '100%',
        padding: '14px',
        backgroundColor: '#10b981',
        color: '#ffffff',
        border: 'none',
        borderRadius: '10px',
        fontSize: '16px',
        fontWeight: '700',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
    },
    listSection: {
        marginTop: '32px'
    },
    listHeader: {
        marginBottom: '16px'
    },
    emptyState: {
        textAlign: 'center',
        padding: '40px 20px',
        backgroundColor: '#f9fafb',
        borderRadius: '12px',
        border: '2px dashed #d1d5db'
    },
    emptyText: {
        margin: 0,
        color: '#6b7280',
        fontSize: '16px'
    },
    contactsList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
    },
    contactCard: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px',
        backgroundColor: '#f9fafb',
        borderRadius: '12px',
        border: '1px solid #e5e7eb',
        transition: 'all 0.2s ease'
    },
    contactInfo: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        flex: 1
    },
    avatarCircle: {
        width: '48px',
        height: '48px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#ffffff',
        fontSize: '20px',
        fontWeight: '700',
        flexShrink: 0
    },
    contactDetails: {
        flex: 1,
        minWidth: 0
    },
    contactName: {
        margin: 0,
        fontSize: '18px',
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: '4px'
    },
    contactPhone: {
        margin: 0,
        fontSize: '15px',
        color: '#6b7280',
        fontFamily: 'monospace'
    },
    deleteButton: {
        padding: '8px 12px',
        backgroundColor: 'transparent',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '20px',
        transition: 'all 0.2s ease',
        flexShrink: 0
    }
};