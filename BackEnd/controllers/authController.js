import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userModel from '../models/userModel.js';

export const register = async (req, res) => {
    const { name, email, password } = req.body
    if (!name || !email || !password) {
        return res.json({ sucess: false, message: 'Ei..Tem Informações Faltando' });
    }
    try {
        const existingUser = await userModel.findOne({ email })

        if (existingUser) {
            return res.json({ sucess: failed, message: "Poxa... alguém já usa esse nome" });


        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new userModel({ name, email, password });
        await user.save();

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        return res.json({sucess:true});
    }
    catch (error) {
        res.json({ sucess: false, message: error.message })
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.json({ sucess: false, message: 'O Email e a Senha são Necessários!' })
    } try {

        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: 'Usuário ou Senha Inválidos' });
        } else {
            // faz uma comparação falsa de senha para manter tempo consistente
            await bcrypt.compare(password, '$2b$10$invalidsaltinvalidsaltinv.aZsKq/h.p7tR3v7uWZ');
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: 'Usuário ou Senha Inválidos' });
        }


        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.json({sucess:true});

    } catch (error) {
        return res.json({ sucess: false, message: error.message });

    }
}

export const logout = async (req,res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        return res.json({sucess:true, message: 'Saiu da conta'})
    }catch(error){
        return res.json({sucess:false, message: error.message});
    }
}
