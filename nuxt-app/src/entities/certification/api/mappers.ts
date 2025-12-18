import type { Certification } from '../model/types';
import type { CertificationBackend } from './types';

export function mapCertification(cert: CertificationBackend): Certification {
    return {
        id: cert.id,
        name: cert.name,
        issuer: cert.issuer,
        date: cert.date,
        link: cert.link
    };
}
