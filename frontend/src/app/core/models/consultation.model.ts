export type LeadStatus = 'New' | 'InProgress' | 'Contacted' | 'Closed';

export interface ConsultationRequest {
  id?: string;
  name: string;
  email: string;
  phone: string;
  serviceInterested: string;
  message: string;
  createdAt?: string;
  updatedAt?: string;
  status?: LeadStatus;
  adminNotes?: string;
}
