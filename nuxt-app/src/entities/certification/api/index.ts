import type { Certification } from '../model/types';
import { 
    getEmployeeCertifications, 
    getEmployeeCertificationById,
    mapCertification,
    type CertificationBackend 
} from './requests';


export { 
    getEmployeeCertifications,
    getEmployeeCertificationById,
    mapCertification,
    type CertificationBackend 
};