import React from 'react';
import { AnimatePresence } from 'framer-motion';
import TaskItem from './TaskItem';
import EmptyState from './EmptyState';

const TaskList = ({ tasks, filter, onDelete, onToggle, onEdit }) => {
    const filteredTasks = tasks.filter(task => {
        if (filter === 'Active') return !task.completed;
        if (filter === 'Completed') return task.completed;
        return true;
    });

    return (
        <div style={{ padding: '0 var(--spacing-md)', paddingBottom: '100px' }}>
            <AnimatePresence mode='popLayout'>
                {filteredTasks.length > 0 ? (
                    filteredTasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onToggle={onToggle}
                            onDelete={onDelete}
                            onEdit={onEdit}
                        />
                    ))
                ) : (
                    <EmptyState filter={filter} />
                )}
            </AnimatePresence>
        </div>
    );
};

export default TaskList;
