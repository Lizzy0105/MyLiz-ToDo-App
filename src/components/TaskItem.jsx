import React, { useState, useRef, useEffect } from 'react';
import { Check, Trash2 } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useDrag } from '@use-gesture/react';

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
    const x = useMotionValue(0);
    const [isDragging, setIsDragging] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.text);
    const inputRef = useRef(null);

    // Background color based on drag direction
    const background = useTransform(x, [-100, 0, 100], ['#ff4d4d', 'var(--color-card)', 'var(--color-secondary)']);
    const deleteOpacity = useTransform(x, [-100, -50], [1, 0]);
    const checkOpacity = useTransform(x, [50, 100], [0, 1]);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isEditing]);

    const handleSave = () => {
        if (editText.trim()) {
            onEdit(task.id, editText);
        } else {
            setEditText(task.text); // Revert if empty
        }
        setIsEditing(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSave();
        } else if (e.key === 'Escape') {
            setEditText(task.text);
            setIsEditing(false);
        }
    };

    const bind = useDrag(({ active, movement: [mx] }) => {
        if (isEditing) return; // Disable drag while editing

        setIsDragging(active);

        // Threshold for action
        if (!active && mx > 100) {
            onToggle(task.id);
        } else if (!active && mx < -100) {
            onDelete(task.id);
        }

        x.set(active ? mx : 0);
    }, {
        axis: 'x',
        filterTaps: true,
        rubberband: true
    });

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            style={{
                marginBottom: 'var(--spacing-sm)',
                position: 'relative',
                touchAction: 'pan-y'
            }}
        >
            {/* Background Actions Layer */}
            <motion.div style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: 0,
                right: 0,
                borderRadius: 'var(--radius-md)',
                background,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0 20px',
                zIndex: 0
            }}>
                <motion.div style={{ opacity: checkOpacity, display: 'flex', alignItems: 'center' }}>
                    <Check color="white" size={24} />
                </motion.div>
                <motion.div style={{ opacity: deleteOpacity, display: 'flex', alignItems: 'center' }}>
                    <Trash2 color="white" size={24} />
                </motion.div>
            </motion.div>

            {/* Foreground Task Content */}
            <motion.div
                {...bind()}
                style={{
                    x,
                    background: 'var(--color-card)',
                    padding: 'var(--spacing-md)',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: isDragging ? '0 8px 20px rgba(0,0,0,0.1)' : 'var(--shadow-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-md)',
                    position: 'relative',
                    zIndex: 1,
                    cursor: isEditing ? 'default' : 'grab'
                }}
                whileTap={{ cursor: isEditing ? 'default' : 'grabbing' }}
            >
                <button
                    onClick={(e) => { e.stopPropagation(); onToggle(task.id); }}
                    style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        border: `2px solid ${task.completed ? 'var(--color-secondary)' : '#ddd'}`,
                        background: task.completed ? 'var(--color-secondary)' : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'all 0.2s ease'
                    }}
                >
                    {task.completed && <Check size={14} color="white" strokeWidth={3} />}
                </button>

                {isEditing ? (
                    <input
                        ref={inputRef}
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onBlur={handleSave}
                        onKeyDown={handleKeyDown}
                        style={{
                            flex: 1,
                            fontSize: '1rem',
                            color: 'var(--color-text)',
                            background: 'transparent',
                            borderBottom: '2px solid var(--color-primary)',
                            padding: '4px 0'
                        }}
                    />
                ) : (
                    <span
                        onClick={() => !task.completed && setIsEditing(true)}
                        style={{
                            flex: 1,
                            fontSize: '1rem',
                            color: task.completed ? 'var(--color-text-light)' : 'var(--color-text)',
                            textDecoration: task.completed ? 'line-through' : 'none',
                            transition: 'all 0.2s ease',
                            userSelect: 'none',
                            cursor: task.completed ? 'default' : 'text'
                        }}
                    >
                        {task.text}
                    </span>
                )}
            </motion.div>
        </motion.div>
    );
};

export default TaskItem;
