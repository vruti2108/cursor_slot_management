import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';

export const validate = (schema: ZodSchema<any>) => (req: Request, res: Response, next: NextFunction) => {
  const result = schema.safeParse({ body: req.body, params: req.params, query: req.query });
  if (!result.success) {
    const first = result.error.issues[0];
    if (!first) {
      return res.status(400).json({ message: 'Invalid request' });
    }
    return res.status(400).json({ message: first.message, path: first.path });
  }
  Object.assign(req, result.data);
  next();
};

