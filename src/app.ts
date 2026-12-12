import express from 'express';
import cors from "cors"
import cookieParser from 'cookie-parser';
import notFoundRouter from './middlewares/not.found.router';
import globalErrorHandler from './middlewares/global.error.handler';

const app = express();

app.use(express.json());
app.use(cors())

app.use(cookieParser());

// 404 Handler
app.use(notFoundRouter);

// Global Error Handler
app.use(globalErrorHandler);





app.get('/', (req, res) => {
  res.send('ConnectX server is run!');
});












export default app



