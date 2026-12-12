import dotenv from 'dotenv'
import path from 'path'


dotenv.config({ path: path.join(process.cwd(), '.env') })


export default {
  port: process.env.PORT!,
  redis_username: process.env.REDIS_USERNAME!,
  redis_password: process.env.REDIS_PASSWORD!,
  redis_host: process.env.REDIS_HOST!,
  redis_port: process.env.REDIS_PORT!,
  smtp_user: process.env.SMTP_USER!,
};