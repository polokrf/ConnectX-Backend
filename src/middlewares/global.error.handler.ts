import { NextFunction, Request, Response } from "express";

const globalErrorHandler = (err:Error, req:Request, res:Response, next:NextFunction) => {
  const statusCode = 500
  
  res.status(statusCode).send({
    success: false,
   message: err.message || "Internal Server Error",
});
 
}


export default globalErrorHandler