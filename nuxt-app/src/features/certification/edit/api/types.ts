import type { Certification } from '@entities/certification';

export type UpdateCertificationRequest = Partial<Omit<Certification, 'id'>>;
