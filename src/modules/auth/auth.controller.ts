import { Request, Response } from "express";
import catchAsyncFun from "../../utils/catchAsyncFun";
import { authService } from "./auth.service";
import clientResponse from "../../utils/client.respons";


const userRegister = catchAsyncFun(async (req:Request, res:Response) => {
  
  const { message } = await authService.userRegister(req.body)
  
  clientResponse(res,{status:201,success:true,message})
})

const emailVerify = catchAsyncFun(async (req:Request, res:Response) => {
  
  const data = await authService.userRegister(req.body)
  
  clientResponse(res,{status:201,success:true,message:'welcome your register successful',data})
})

const userLogin = catchAsyncFun(async (req:Request, res:Response) => {
  
  const data = await authService.userLogin(req.body)
  
  clientResponse(res,{status:200,success:true,message:'welcome your login successful',data})
})



export const authController = {
  userRegister,
  emailVerify,
  userLogin
}