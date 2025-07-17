import express from 'express'
import { isAuthenticated, login, logout, register, resetPassword, sendResetOtp, sendVerifyOtp, verifyEmail, } from '../controllers/authController.js';
import userAuth from '../middleware/userAuth.js';
// otp = one time password === senha de um uso == codigo
const authRouter = express.Router();

authRouter.post('/registro', register);
authRouter.post('/login', login);
authRouter.post('/logout', logout);
authRouter.post('/enviar-codigo-verificacao', userAuth, sendVerifyOtp);
authRouter.post('/verificar-conta', userAuth, verifyEmail);
authRouter.post('/autenticado', userAuth, isAuthenticated);
authRouter.post('/enviar-codigo-reset', sendResetOtp);
authRouter.post('/alterar-senha', resetPassword);

export default authRouter;