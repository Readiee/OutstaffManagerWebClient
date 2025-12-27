/**
 * Функция для склонения русских слов в зависимости от числа
 * @param count - число
 * @param one - форма для 1 (например, "роль")
 * @param few - форма для 2-4 (например, "роли")
 * @param many - форма для 5+ (например, "ролей")
 * @returns строка с числом и правильной формой слова
 */
export function pluralize(count: number, one: string, few: string, many: string): string {
    const absCount = Math.abs(count);
    const lastDigit = absCount % 10;
    const lastTwoDigits = absCount % 100;

    // Числа, оканчивающиеся на 11-14, всегда используют форму "many"
    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
        return `${count} ${many}`;
    }

    // Числа, оканчивающиеся на 1, используют форму "one"
    if (lastDigit === 1) {
        return `${count} ${one}`;
    }

    // Числа, оканчивающиеся на 2-4, используют форму "few"
    if (lastDigit >= 2 && lastDigit <= 4) {
        return `${count} ${few}`;
    }

    // Все остальные случаи используют форму "many"
    return `${count} ${many}`;
}

/**
 * Склонение слова "роль"
 * @param count - количество ролей
 * @returns строка вида "1 роль", "2 роли", "5 ролей"
 */
export function pluralizeRoles(count: number): string {
    return pluralize(count, 'роль', 'роли', 'ролей');
}

/**
 * Склонение слова "проект"
 * @param count - количество проектов
 * @returns строка вида "1 проект", "2 проекта", "5 проектов"
 */
export function pluralizeProjects(count: number): string {
    return pluralize(count, 'проект', 'проекта', 'проектов');
}

/**
 * Склонение слова "кандидат"
 * @param count - количество кандидатов
 * @returns строка вида "1 кандидат", "2 кандидата", "5 кандидатов"
 */
export function pluralizeCandidates(count: number): string {
    return pluralize(count, 'кандидат', 'кандидата', 'кандидатов');
}
