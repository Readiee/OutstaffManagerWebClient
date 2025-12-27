import type { Certification } from '@entities/certification';

export type AddCertificationRequest = Omit<Certification, 'id'>;
