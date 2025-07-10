import express from 'express'
import { login, logout, register } from '../controllers/authController.js';

const authRouter = express.Router();

authRouter.post('/registrar', register);
authRouter.post('/logar', login);
authRouter.post('/logout', logout);

export default authRouter;