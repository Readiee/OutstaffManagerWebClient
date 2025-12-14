import { format, parse, parseISO, isValid } from 'date-fns';
import { ru } from 'date-fns/locale';

/**
 * Helper to parse "DD.MM.YYYY" string to Date
 */
export const parseDate = (dateStr?: string): Date | null => {
    if (!dateStr) return null;
    const parsed = parse(dateStr, 'dd.MM.yyyy', new Date());
    return isValid(parsed) ? parsed : null;
};

/**
 * Helper to format Date to "DD.MM.YYYY"
 */
export const formatDate = (date: Date): string => {
    return format(date, 'dd.MM.yyyy');
};

/**
 * Format ISO string to user friendly format
 * Default format: dd.MM.yyyy (e.g. 12.12.2025)
 */
export const formatIsoDate = (isoStr?: string, formatStr: string = 'dd.MM.yyyy'): string => {
    if (!isoStr) return '';
    try {
        const date = parseISO(isoStr);
        if (!isValid(date)) return isoStr;
        return format(date, formatStr, { locale: ru });
    } catch (e) {
        return isoStr || '';
    }
};

