import React from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import type { Task } from '../../../types';
import './TaskCard.css';

interface TaskCardProps {
    task: Task;
    currentUserId?: string;
    onEdit?: (task: Task) => void;
    onDelete?: (task: Task) => void;
}

const statusLabels: Record<string, string> = {
    PENDING: 'Pendente',
    IN_PROGRESS: 'Em Progresso',
    COMPLETED: 'Concluído',
};

const statusColors: Record<string, string> = {
    PENDING: 'status--pending',
    IN_PROGRESS: 'status--in-progress',
    COMPLETED: 'status--completed',
};

/**
 * TaskCard component to display a single task
 */
export const TaskCard: React.FC<TaskCardProps> = ({ task, currentUserId, onEdit, onDelete }) => {
    const isOwner = currentUserId && task.userId === currentUserId;

    const handleDelete = () => {
        if (onDelete && window.confirm('Tem certeza que deseja excluir esta task?')) {
            onDelete(task);
        }
    };

    return (
        <div className="task-card">
            <div className="task-card-header">
                <h3 className="task-card-title">{task.title}</h3>
                <div className="task-card-badges">
                    <span className={`task-card-badge ${statusColors[task.status]}`}>
                        {statusLabels[task.status]}
                    </span>
                    <span className={`task-card-badge ${task.visibility === 'PUBLIC' ? 'badge--public' : 'badge--private'}`}>
                        {task.visibility === 'PUBLIC' ? 'Público' : 'Privado'}
                    </span>
                </div>
            </div>

            {task.description && (
                <p className="task-card-description">{task.description}</p>
            )}

            <div className="task-card-footer">
                {task.user && (
                    <span className="task-card-author">
                        Por: {task.user.name}
                    </span>
                )}

                {isOwner && (
                    <div className="task-card-actions">
                        {onEdit && (
                            <button
                                className="task-card-edit"
                                onClick={() => onEdit(task)}
                                title="Editar task"
                            >
                                <FiEdit2 size={16} />
                                <span>Editar</span>
                            </button>
                        )}
                        {onDelete && (
                            <button
                                className="task-card-delete"
                                onClick={handleDelete}
                                title="Excluir task"
                            >
                                <FiTrash2 size={16} />
                                <span>Excluir</span>
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};
