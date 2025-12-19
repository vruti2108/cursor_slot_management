import { Schema, model } from 'mongoose';

export type RequestStatus = 'pending' | 'approved' | 'rejected';

export interface IConnectRequest {
  name: string;
  email: string;
  reason: string;
  preferredDate: string;
  preferredTime: string;
  status: RequestStatus;
  adminMessage?: string;
}

const connectRequestSchema = new Schema<IConnectRequest>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    reason: { type: String, required: true, trim: true },
    preferredDate: { type: String, required: true },
    preferredTime: { type: String, required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    adminMessage: { type: String },
  },
  { timestamps: true }
);

export const ConnectRequest = model<IConnectRequest>('ConnectRequest', connectRequestSchema);

