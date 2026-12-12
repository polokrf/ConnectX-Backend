import bcrypt from 'bcryptjs';
import { createHash } from 'node:crypto';
import generateOTP from '../../utils/generate.opt';
import { prisma } from '../../lib/prisma';
import redisClient from '../../lib/redis.client';
import renderEmailTemplate from '../../lib/ejs.config';
import transporter from '../../lib/node.mailer';
import config from '../../config';
import { IEmailVerify, IUserLogin, IUserRegister } from './auth.interface';

const userRegister = async (payload: IUserRegister) => {
  const isExistsUser = await prisma.user.findUnique({
    where: {
      email: payload.email,
    },
  });

  if (isExistsUser) {
    throw new Error('User already exists. Please login.');
  }

  // Password hashing
  const passwordHash = await bcrypt.hash(payload.password, 10);

  // Generate OTP
  const otp = generateOTP();

  // Hash OTP
  const otpHash = createHash('sha256').update(otp).digest('hex');

  // Redis TTL: 5 minutes
  const redisTTL = 60 * 5;

  const redisKey = `user_email:${payload.email}`;
  const otpKey = `user_otp:${payload.email}`;

  const redisPayload = JSON.stringify({
    name: payload.name,
    username: payload.username,
    email: payload.email,
    passwordHash,
    
  });



  await redisClient.set(redisKey, redisPayload, {
    expiration: {
      type: 'EX',
      value: redisTTL,
    },
  });

  await redisClient.set(otpKey, otpHash, {
    expiration: {
      type: 'EX',
      value: redisTTL,
    },
  });

  // Render EJS template
  const emailEjs = await renderEmailTemplate('otp', {
    name: payload.name,
    otp,
    expiresIn: '5 minutes',
  });

  // Send Email
  await transporter.sendMail({
    from: config.smtp_user,
    to: payload.email,
    subject: 'ConnectX - Email Verification',
    html: emailEjs,
  });

  return {
    message: 'Verification OTP sent successfully.',
  };
};


const emailVerify = async (payload:IEmailVerify) => {
  const { otp, email } = payload
  
  const userOtp = createHash('sha256').update(otp).digest('hex');

  const redisKey = `user_email:${email}`;
  const otpKey=`user_otp:${email}`

  const redisOtp = await redisClient.get(otpKey)

  if (!redisOtp) {
    throw new Error('OTP time over Plz register again')
  }

  if (userOtp !== redisOtp) {
    throw new Error('Invalid OTP.');
  }

  const userInfo = await redisClient.get(redisKey)

  if (!userInfo) {
    throw new Error('user payload is missing plz register again')
  }

  const userPayload = JSON.parse(userInfo)
  

  const insertUser = await prisma.user.create({
    data: {
      ...userPayload,
      emailVerify:true
    },
    select: {
      id:true,
      name: true,
      username: true,
      email:true
    }
  })

 
  

 const emailEjs = await renderEmailTemplate('emailVerifySuccess.ejs',{name:insertUser.name});

  
  await transporter.sendMail({
    from: config.smtp_user,
    to: email,
    subject: 'ConnectX - Email Verification Successful',
    html: emailEjs,
  });

  await redisClient.del(redisKey)
  await redisClient.del(otpKey);

  return insertUser
}


;

const userLogin = async (payload: IUserLogin) => {
  const { email, password } = payload;

  // Find user by email
  const isExistsUser = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!isExistsUser) {
    throw new Error('Invalid email or password');
  }

  // Check email verification
  if (!isExistsUser.emailVerified) {
    throw new Error('Please verify your email first');
  }

  // Check password availability
  if (!isExistsUser.passwordHash) {
    throw new Error('Please login using your Google account');
  }

  // Compare password
  const isPasswordMatch = await bcrypt.compare(
    password,
    isExistsUser.passwordHash,
  );

  if (!isPasswordMatch) {
    throw new Error('Invalid email or password');
  }

  // Return safe user information
  return {
    id: isExistsUser.id,
    name: isExistsUser.name,
    username: isExistsUser.username,
    email: isExistsUser.email,
    avatar: isExistsUser.avatar,
    status: isExistsUser.status,
  };
};




export const authService = {
  userRegister,
  emailVerify,
  userLogin
}