import React, { useState } from 'react';
import { Plus, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AddTask = ({ onAdd }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [text, setText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        onAdd(text);
        setText('');
        setIsOpen(false);
    };

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            style={{
                                position: 'fixed',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                background: 'rgba(0,0,0,0.3)',
                                backdropFilter: 'blur(4px)',
                                zIndex: 20
                            }}
                        />
                        {/* Modal */}
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            style={{
                                position: 'fixed',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                background: 'white',
                                borderTopLeftRadius: 'var(--radius-lg)',
                                borderTopRightRadius: 'var(--radius-lg)',
                                padding: 'var(--spacing-lg)',
                                zIndex: 21,
                                boxShadow: '0 -4px 20px rgba(0,0,0,0.1)'
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-md)' }}>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: '700' }}>New Task</h3>
                                <button onClick={() => setIsOpen(false)}>
                                    <X size={24} color="var(--color-text-light)" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                                <input
                                    autoFocus
                                    type="text"
                                    value={text}
                                    onChange={(e) => setText(e.target.value)}
                                    placeholder="What needs to be done?"
                                    style={{
                                        flex: 1,
                                        padding: '12px 16px',
                                        borderRadius: 'var(--radius-md)',
                                        background: 'var(--color-bg)',
                                        fontSize: '1rem'
                                    }}
                                />
                                <button
                                    type="submit"
                                    disabled={!text.trim()}
                                    style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: 'var(--radius-md)',
                                        background: text.trim() ? 'var(--gradient-main)' : '#eee',
                                        color: 'white',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        transition: 'all 0.2s ease'
                                    }}
                                >
                                    <Send size={20} />
                                </button>
                            </form>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            <div style={{
                position: 'absolute',
                bottom: 'var(--spacing-lg)',
                right: 'var(--spacing-lg)',
                zIndex: 10
            }}>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(true)}
                    style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: 'var(--radius-full)',
                        background: 'var(--gradient-main)',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: 'var(--shadow-lg)',
                        cursor: 'pointer'
                    }}
                >
                    <Plus size={32} strokeWidth={2.5} />
                </motion.button>
            </div>
        </>
    );
};

export default AddTask;
