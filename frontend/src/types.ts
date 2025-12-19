export type RequestStatus = 'pending' | 'approved' | 'rejected';

export interface ConnectRequest {
  _id: string;
  name: string;
  email: string;
  reason: string;
  preferredDate: string;
  preferredTime: string;
  status: RequestStatus;
  adminMessage?: string;
  createdAt: string;
}

