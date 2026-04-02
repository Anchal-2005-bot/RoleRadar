import { Request, Response, NextFunction } from 'express';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('[Error]:', err);
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || 'An unexpected anomaly occurred in the cosmic vacuum.',
    details: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};
