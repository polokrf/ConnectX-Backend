import type { Request, Response, NextFunction } from 'express';

const notFoundRouter = (req: Request, res: Response, next: NextFunction) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
};

export default notFoundRouter;
