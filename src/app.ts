import express from 'express';
import cors from "cors"
import cookieParser from 'cookie-parser';
import notFoundRouter from './middlewares/not.found.router';
import globalErrorHandler from './middlewares/global.error.handler';
import { authRouter } from './modules/auth/auth.route';

const app = express();

app.use(express.json());
app.use(cors())

app.use(cookieParser());

// 404 Handler
app.use(notFoundRouter);

// Global Error Handler
app.use(globalErrorHandler);



app.use('/api/v1/auth',authRouter)


app.get('/', (req, res) => {
  res.send('ConnectX server is run!');
});












export default app



