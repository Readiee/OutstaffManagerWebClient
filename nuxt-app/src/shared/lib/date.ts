/**
 * Helper to parse "DD.MM.YYYY" string to Date
 */
export const parseDate = (dateStr?: string): Date | null => {
    if (!dateStr) return null;
    const [day, month, year] = dateStr.split('.').map(Number);
    if (!day || !month || !year) return null;
    return new Date(year, month - 1, day);
};

/**
 * Helper to format Date to "DD.MM.YYYY"
 */
export const formatDate = (date: Date): string => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
};
