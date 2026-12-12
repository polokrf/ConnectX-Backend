import z from 'zod';
import catchAsyncFun from '../utils/catchAsyncFun';
import { NextFunction, Request, Response } from 'express';

const zodValidation = (payload: z.ZodType) => {
  return catchAsyncFun(async (req:Request, res:Response, next:NextFunction) => {
    const validPayload = payload.safeParse(req.body);

    if (!validPayload.success) {
      const errors = validPayload.error.issues.map(issue => ({
        path: issue.path.join('.'),
        message: issue.message,
      }));

      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors,
      });
    }

    req.body = validPayload.data;

    next();
  });
};

export default zodValidation;
