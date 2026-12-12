import { triggerAsyncId } from "node:async_hooks";
import prisma7Config from "../prisma7.config";
import app from "./app";
import { prisma } from "./lib/prisma";
import config from "./config";
import redisClient from "./lib/redis.client";
import transporter from "./lib/node.mailer";
// import { prisma } from "./lib/prisma";


const port = config.port || 5000;

const main = async () => {
  try {
    await prisma.$connect()
    console.log('db is connect')
    await redisClient.connect()
    console.log('redis is connect')
    
  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
  
} catch (error:any) {
    console.log(error.message)
    await prisma.$disconnect()
    await redisClient.disconnect()
}
}

main()