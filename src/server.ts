import { triggerAsyncId } from "node:async_hooks";
import prisma7Config from "../prisma7.config";
import app from "./app";
import { prisma } from "./lib/prisma";
import config from "./config";
// import { prisma } from "./lib/prisma";


const port = config.port || 5000;

const main = async () => {
  try {
    await prisma.$connect()
    console.log('db is connect')
  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
  
} catch (error:any) {
    console.log(error.message)
    await prisma.$disconnect()
}
}

main()