import { NextFunction, Request, RequestHandler, Response } from "express"

const catchAsyncFun = (fun:RequestHandler) => {
  return async (req:Request, res:Response, next:NextFunction) => {
    try {
      await fun(req,res,next)
    } catch (error) {
      next(error)
    }
  }
}


export default catchAsyncFun