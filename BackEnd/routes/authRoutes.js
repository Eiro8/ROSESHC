import express from 'express'
import { isAuthenticated, login, logout, register, sendVerifyOtp, verifyEmail, } from '../controllers/authController.js';
import userAuth from '../middleware/userAuth.js';

const authRouter = express.Router();

authRouter.post('/registro', register);
authRouter.post('/login', login);
authRouter.post('/logout', logout);
authRouter.post('/enviar-codigo', userAuth, sendVerifyOtp);
authRouter.post('/verificar-conta', userAuth, verifyEmail);
authRouter.post('/autenticado', userAuth, isAuthenticated);


export default authRouter;