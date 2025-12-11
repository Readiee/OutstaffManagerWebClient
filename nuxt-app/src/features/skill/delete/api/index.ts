import { mockProjectRoles } from '@entities/project-role';

/**
 * Удалить навык из роли
 * TODO: DELETE /api/roles/:roleId/skills/:skillId
 */
export async function deleteSkillFromRole(roleId: number, skillId: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // TODO: Заменить на API запрос: api.delete('/roles/' + roleId + '/skills/' + skillId)
    
    // TODO: Убрать манипуляцию с mock при подключении backend
    const role = mockProjectRoles.find(r => r.id === roleId);
    if (role && role.skills) {
        const skillIndex = role.skills.findIndex((s: any) => s.name === 'Skill ' + skillId);
        if (skillIndex !== -1) {
            role.skills.splice(skillIndex, 1);
        }
    }
}
