import { apiClient } from '@shared';
import type { Project } from '@entities/project';
import { getProjectById } from '@entities/project';
import type { UpdateProjectDTO } from '@entities/project/api/types';

export async function updateProject(id: number, data: Partial<Project>): Promise<Project | null> {
    const dto: any = {
        name: data.title,
        description: data.description,
        status: data.status === 'Черновик' ? 'draft' : 
                data.status === 'Активный' ? 'active' :
                data.status === 'Завершен' ? 'completed' : 
                data.status === 'Отменен' ? 'cancelled' : 
                data.status,
        client_id: data.companyId,
        start_date: data.startDate,
        end_date: data.endDate
    };
    
    Object.keys(dto).forEach(key => dto[key] === undefined && delete dto[key]);

    await apiClient(`/project/${id}`, {
        method: 'PATCH',
        body: dto
    });
    // TODO: remove alert
    alert('Project updated successfully');
    return await getProjectById(id);
}
