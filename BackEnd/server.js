import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());
// para todas requests serem parseadas em json
app.use(cookieParser());
//para ler cookies e trabalhar com eles
app.use(cors({credentials: true}));
//para compartilhar data entre diferentes origens

app.listen(port, () => console.log(`App funcionando na port ${port}`));

