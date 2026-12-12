export interface IUserRegister {
  name:string;
  username:string;
  email: string;
  password: string;
}

export interface IEmailVerify{
  otp: string,
  email:string
}

export interface IUserLogin{
  email: string,
  password:string
}