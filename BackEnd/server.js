import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDB from './config/mongodb.js';
import authRouter from './routes/authRoutes.js'
import userRouter from "./routes/userRoutes.js";
import userAuth from './middleware/userAuth.js';
import { getUserData } from './controllers/userController.js';

const app = express();
const port = process.env.PORT || 4000;
connectDB();

const allowedOrigins = [`http://localhost:${process.env.REACT_APP_FRONTEND_PORT}`];


app.use(express.json());
// para todas requests serem parseadas em json

app.use(cookieParser());
//para ler cookies e trabalhar com eles

app.use(cors({ origin: allowedOrigins, credentials: true }));
//para compartilhar data entre diferentes origens

//API Endpoints ou rotas sla
//syntax: nomedoapp.use('/rotadoendpoint', nomedoendpoint)
app.get('/', (req, res) => res.send("API Funcionando"));

app.get('/api/user/data', userAuth, getUserData);
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);



app.listen(port, () => console.log(`App funcionando na port ${port}`));
// inicializando servidor na port definida na const port.