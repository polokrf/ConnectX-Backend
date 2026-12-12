import z from 'zod';

export const registerPayload = z.object({
  name: z
    .string('Name must be a string')
    .min(2, 'Name must be at least 2 characters'),

  username: z
    .string('Username must be a string')
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username cannot exceed 20 characters'),

  email: z.email('Please provide a valid email address'),

  password: z
    .string('Password must be a string')
    .min(6, 'Password must be at least 6 characters')
    .max(8, 'Password cannot exceed 8 characters'),
});

export const emailVerifyPayload = z.object({
 otp:z.string('plz provide valid otp at 6 digit').min(6,'give me otp at least 6 characters').max(6,'give opt exceed 6 characters '),
  email: z.email('Please provide a valid email address'),

  
});

export const userLoginPayload = z.object({
 
  email: z.email('Please provide a valid email address'),

  password: z
    .string('Password must be a string')
    .min(6, 'Password must be at least 6 characters')
    .max(8, 'Password cannot exceed 8 characters'),
});

