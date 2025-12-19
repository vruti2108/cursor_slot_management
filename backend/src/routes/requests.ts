import { Router } from 'express';
import { z } from 'zod';
import { ConnectRequest } from '../models/ConnectRequest';
import { validate } from '../middleware/validate';
import { requireAdmin, AuthRequest } from '../middleware/auth';
import { sendApprovalEmail, sendNewRequestEmail } from '../services/emailService';

const router = Router();

const createSchema = z.object({
  body: z.object({
    name: z.string().min(2, { message: 'Name is required' }),
    email: z.string().email({ message: 'Valid email required' }),
    reason: z.string().min(10, { message: 'Please describe your reason (min 10 chars)' }),
    preferredDate: z.string().min(1, { message: 'Preferred date required' }),
    preferredTime: z.string().min(1, { message: 'Preferred time required' }),
  }),
});

router.post('/', validate(createSchema), async (req, res) => {
  const payload = req.body;
  const request = await ConnectRequest.create({ ...payload, status: 'pending' });
  await sendNewRequestEmail(payload);
  res.status(201).json({ message: 'Request submitted', request });
});

router.get('/', requireAdmin, async (_req: AuthRequest, res) => {
  const requests = await ConnectRequest.find().sort({ createdAt: -1 });
  res.json({ requests });
});

const approveSchema = z.object({
  params: z.object({ id: z.string() }),
  body: z.object({
    adminMessage: z.string().max(500).optional(),
    preferredDate: z.string().optional(),
    preferredTime: z.string().optional(),
  }),
});

router.patch('/:id/approve', requireAdmin, validate(approveSchema), async (req: AuthRequest, res) => {
  const { id } = req.params;
  const { adminMessage, preferredDate, preferredTime } = req.body;
  const request = await ConnectRequest.findById(id);
  if (!request) return res.status(404).json({ message: 'Request not found' });

  request.status = 'approved';
  if (adminMessage) request.adminMessage = adminMessage;
  if (preferredDate) request.preferredDate = preferredDate;
  if (preferredTime) request.preferredTime = preferredTime;
  await request.save();

  await sendApprovalEmail({
    to: request.email,
    name: request.name,
    preferredDate: request.preferredDate,
    preferredTime: request.preferredTime,
    adminMessage,
  });

  res.json({ message: 'Approved', request });
});

const rejectSchema = z.object({
  params: z.object({ id: z.string() }),
  body: z.object({
    adminMessage: z.string().min(5, { message: 'Add a short reason' }),
  }),
});

router.patch('/:id/reject', requireAdmin, validate(rejectSchema), async (req: AuthRequest, res) => {
  const { id } = req.params;
  const { adminMessage } = req.body;
  const request = await ConnectRequest.findById(id);
  if (!request) return res.status(404).json({ message: 'Request not found' });

  request.status = 'rejected';
  request.adminMessage = adminMessage;
  await request.save();

  res.json({ message: 'Rejected', request });
});

export default router;

