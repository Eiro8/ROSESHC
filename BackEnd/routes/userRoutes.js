import express from 'express';
import userAuth from '../middleware/userAuth.js';
import { getUserData } from '../controllers/userController.js';

// definição de router userRouter;
const userRouter = express.Router();

// a syntaxe pra express router é:
//nomedorouter.get('nomedorouter', nomedomiddleware, nomedocontrollerfunction).
userRouter.get('/data', userAuth,getUserData);




export default userRouter;