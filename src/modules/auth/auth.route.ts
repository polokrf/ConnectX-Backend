import express from 'express'
import zodValidation from '../../middlewares/zod.validation'
import { authController } from './auth.controller'
import { emailVerifyPayload, registerPayload, userLoginPayload } from './auth.validation'

const router = express.Router()


router.post('/register', zodValidation(registerPayload), authController.userRegister)

router.post('/email-verify', zodValidation(emailVerifyPayload), authController.emailVerify)

router.post('/login',zodValidation(userLoginPayload),authController.userLogin)

export const authRouter= router