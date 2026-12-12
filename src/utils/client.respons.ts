import { Response } from "express"


interface IResponse{
  status: number,
  success: boolean,
  message: string,
  data?: unknown,
  meta?:unknown
}
const clientResponse = (res:Response, data:IResponse) => {
  res.status(data.status).json({
    status: data.status,
    success: data.success,
    message: data.message,
    ...(data.data !== undefined && { data: data.data }),
    ...(data.meta !== undefined && { meta: data.meta }),
  });
}


export default clientResponse