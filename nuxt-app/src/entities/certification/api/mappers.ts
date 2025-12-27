import type { Certification } from '../model/types';
import type { CertificationBackend } from './types';
import { formatIsoDate } from '@shared';

export function mapCertification(cert: CertificationBackend): Certification {
    return {
        id: cert.id,
        name: cert.name,
        issuer: cert.issuer,
        date: formatIsoDate(cert.date),
        link: cert.link
    };
}
