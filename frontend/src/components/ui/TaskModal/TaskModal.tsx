import React, { useState, useEffect } from 'react';
import { Button, Input, Alert } from '../index';
import type { Task } from '../../../types';
import type { CreateTaskInput, UpdateTaskInput } from '../../../services/api';
import './TaskModal.css';

interface TaskModalProps {
    isOpen: boolean;
    task?: Task | null;
    onClose: () => void;
    onSave: (data: CreateTaskInput | UpdateTaskInput) => Promise<void>;
}

/**
 * Modal for creating/editing tasks
 */
export const TaskModal: React.FC<TaskModalProps> = ({ isOpen, task, onClose, onSave }) => {
    const [formData, setFormData] = useState<CreateTaskInput>({
        title: '',
        description: '',
        status: 'PENDING',
        visibility: 'PRIVATE',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (task) {
            setFormData({
                title: task.title,
                description: task.description || '',
                status: task.status,
                visibility: task.visibility,
            });
        } else {
            setFormData({
                title: '',
                description: '',
                status: 'PENDING',
                visibility: 'PRIVATE',
            });
        }
        setError(null);
    }, [task, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.title.trim()) {
            setError('Título é obrigatório');
            return;
        }

        try {
            setLoading(true);
            setError(null);
            await onSave(formData);
            onClose();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erro ao salvar task');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{task ? 'Editar Task' : 'Nova Task'}</h2>
                    <button className="modal-close" onClick={onClose}>×</button>
                </div>

                {error && (
                    <Alert
                        variant="error"
                        message={error}
                        onDismiss={() => setError(null)}
                    />
                )}

                <form className="modal-form" onSubmit={handleSubmit}>
                    <Input
                        label="Título"
                        type="text"
                        placeholder="Digite o título da task"
                        value={formData.title}
                        onChange={(value) => setFormData(prev => ({ ...prev, title: value }))}
                        disabled={loading}
                    />

                    <div className="form-group">
                        <label className="form-label">Descrição</label>
                        <textarea
                            className="form-textarea"
                            placeholder="Digite a descrição (opcional)"
                            value={formData.description}
                            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                            disabled={loading}
                            rows={3}
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Status</label>
                            <select
                                className="form-select"
                                value={formData.status}
                                onChange={(e) => setFormData(prev => ({
                                    ...prev,
                                    status: e.target.value as CreateTaskInput['status']
                                }))}
                                disabled={loading}
                            >
                                <option value="PENDING">Pendente</option>
                                <option value="IN_PROGRESS">Em Progresso</option>
                                <option value="COMPLETED">Concluída</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Visibilidade</label>
                            <select
                                className="form-select"
                                value={formData.visibility}
                                onChange={(e) => setFormData(prev => ({
                                    ...prev,
                                    visibility: e.target.value as CreateTaskInput['visibility']
                                }))}
                                disabled={loading}
                            >
                                <option value="PRIVATE">Privada</option>
                                <option value="PUBLIC">Pública</option>
                            </select>
                        </div>
                    </div>

                    <div className="modal-actions">
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={onClose}
                            disabled={loading}
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            loading={loading}
                        >
                            {task ? 'Salvar' : 'Criar'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};
