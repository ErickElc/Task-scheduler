import React, { useEffect, useState, useCallback } from 'react';
import { TaskCard, Alert, Button, TaskModal } from '../../components';
import { tasksApi } from '../../services';
import type { CreateTaskInput, UpdateTaskInput } from '../../services/api';
import { useAuth } from '../../contexts';
import type { Task } from '../../types';
import './HomePage.css';

/**
 * Home page showing tasks with filters
 */
export const HomePage: React.FC = () => {
    const { user, token } = useAuth();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Filters
    const [statusFilter, setStatusFilter] = useState<string>('');
    const [visibilityFilter, setVisibilityFilter] = useState<string>('');

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);

    const fetchTasks = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            if (user && token) {
                // Logged in - get filtered tasks
                const response = await tasksApi.getTasks(token, {
                    status: statusFilter || undefined,
                    visibility: visibilityFilter || undefined,
                    limit: 50,
                });
                setTasks(response.data.tasks);
            } else {
                // Not logged in - get public tasks with optional status filter
                const response = await tasksApi.getPublicTasks({
                    limit: 50,
                    status: statusFilter || undefined,
                });
                setTasks(response.data.tasks);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erro ao carregar tasks');
        } finally {
            setLoading(false);
        }
    }, [user, token, statusFilter, visibilityFilter]);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    const handleOpenCreate = () => {
        setEditingTask(null);
        setIsModalOpen(true);
    };

    const handleOpenEdit = (task: Task) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingTask(null);
    };

    const handleSaveTask = async (data: CreateTaskInput | UpdateTaskInput) => {
        if (!token) return;

        if (editingTask) {
            await tasksApi.updateTask(token, editingTask.id, data);
        } else {
            await tasksApi.createTask(token, data as CreateTaskInput);
        }

        await fetchTasks();
    };

    const handleDeleteTask = async (task: Task) => {
        if (!token) return;

        try {
            await tasksApi.deleteTask(token, task.id);
            await fetchTasks();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erro ao excluir task');
        }
    };

    return (
        <div className="home-page">
            <div className="home-container">
                <header className="home-header">
                    <div className="home-header-content">
                        <h1 className="home-title">Tasks</h1>
                        {user && (
                            <Button variant="primary" onClick={handleOpenCreate}>
                                + Nova Task
                            </Button>
                        )}
                    </div>
                    <p className="home-subtitle">
                        {user
                            ? 'Gerencie suas tasks e veja as tasks públicas'
                            : 'Veja todas as tasks públicas da comunidade'
                        }
                    </p>
                </header>

                {/* Filters - status always visible, visibility only when logged in */}
                <div className="home-filters">
                    <div className="filter-group">
                        <label className="filter-label">Status</label>
                        <select
                            className="filter-select"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="">Todos</option>
                            <option value="PENDING">Pendente</option>
                            <option value="IN_PROGRESS">Em Progresso</option>
                            <option value="COMPLETED">Concluída</option>
                        </select>
                    </div>

                    {user && (
                        <div className="filter-group">
                            <label className="filter-label">Visibilidade</label>
                            <select
                                className="filter-select"
                                value={visibilityFilter}
                                onChange={(e) => setVisibilityFilter(e.target.value)}
                            >
                                <option value="">Todas</option>
                                <option value="PUBLIC">Públicas</option>
                                <option value="PRIVATE">Privadas</option>
                            </select>
                        </div>
                    )}
                </div>

                {error && (
                    <Alert
                        variant="error"
                        message={error}
                        onDismiss={() => setError(null)}
                    />
                )}

                {loading ? (
                    <div className="home-loading">
                        <div className="home-spinner" />
                        <p>Carregando tasks...</p>
                    </div>
                ) : tasks.length === 0 ? (
                    <div className="home-empty">
                        <p>Nenhuma task encontrada.</p>
                        {user && (
                            <Button variant="primary" onClick={handleOpenCreate}>
                                Criar primeira task
                            </Button>
                        )}
                    </div>
                ) : (
                    <div className="tasks-grid">
                        {tasks.map((task) => (
                            <TaskCard
                                key={task.id}
                                task={task}
                                currentUserId={user?.id}
                                onEdit={handleOpenEdit}
                                onDelete={handleDeleteTask}
                            />
                        ))}
                    </div>
                )}
            </div>

            <TaskModal
                isOpen={isModalOpen}
                task={editingTask}
                onClose={handleCloseModal}
                onSave={handleSaveTask}
            />
        </div>
    );
};
