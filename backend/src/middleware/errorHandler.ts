import { Request, Response, NextFunction } from 'express';

// Generic error handler to avoid leaking implementation details
export const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ message: 'Something went wrong' });
};

