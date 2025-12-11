import { apiClient } from '@shared';

/**
 * Удалить проект
 * DELETE /project/:id
 */
export async function deleteProject(id: number): Promise<void> {
    await apiClient(`/project/${id}`, {
        method: 'DELETE'
    });
}
