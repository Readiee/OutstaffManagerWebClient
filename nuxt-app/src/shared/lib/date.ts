import { format, parse, parseISO, isValid } from 'date-fns';
import { ru } from 'date-fns/locale';

/**
 * Helper to parse "DD.MM.YYYY" string to Date
 */
export const parseDate = (dateStr?: string): Date | null => {
    if (!dateStr) return null;
    
    // Try parsing as ISO first (common from backend)
    let parsed = parseISO(dateStr);
    if (isValid(parsed)) return parsed;

    // Fallback to dd.MM.yyyy (custom format)
    parsed = parse(dateStr, 'dd.MM.yyyy', new Date());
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

/**
 * Helper to convert a Date object to an ISO string (yyyy-MM-dd)
 */
export const convertToIsoFormat = (date?: Date | null): string => {
    if (!date) return '';
    return format(date, 'yyyy-MM-dd');
};


