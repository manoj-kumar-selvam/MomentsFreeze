export interface ConsultationRequest {
  id?: string;
  name: string;
  email: string;
  phone: string;
  serviceInterested: string;
  message: string;
  createdAt?: string;
  status?: 'New' | 'Contacted' | 'Closed';
}
