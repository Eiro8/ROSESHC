import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userModel from '../models/userModel.js';
import { text } from 'express';
import transporter from '../config/nodemailer.js';

//cria usuario a partir do input em form e manda email imediatamente
export const register = async (req, res) => {
    const { name, email, password } = req.body
    if (!name || !email || !password) {
        return res.json({ success: false, message: 'Ei..Tem Informações Faltando' });
    }
    try {
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.json({ success: false, message: "Poxa... alguém já usa esse nome" });


        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new userModel({ name, email, password: hashedPassword });
        await user.save();

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        // const async contento o envio de 
        /*(async () => {
            const mailOptions = await transporter.sendMail({
                from: process.env.SENDER_EMAIL,
                to: email,
                subject: 'Boas vindas a RHC',
                text: `Bem vindo a RosesHardware Club! Sua conta foi criada com o email: ${email} `
            });

            console.log("Email enviado á:", email);
        })();*/

        //Enviando e-mail de boas vindas
        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: 'Boas vindas a RHC',
            text: `Bem vindo a RosesHardware Club! Sua conta foi criada com o email: ${email} `
        }

        await transporter.sendMail(mailOptions);

        return res.json({ sucess: true });
    }
    catch (error) {
        res.json({ sucess: false, message: "erro interno do servidor: " + error.message });
    }
}
//corrige e verifica input em forms, se === a algum usuario no bd, loga.
export const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.json({ sucess: false, message: 'O Email e a Senha são Necessários!' })
    } try {

        const user = await userModel.findOne({ email });
        if (!user) {
            // faz uma comparação falsa de senha para manter tempo consistente
            await bcrypt.compare(password, '$2b$10$invalidsaltinvalidsaltinv.aZsKq/h.p7tR3v7uWZ');
            return res.json({ success: false, message: 'Usuário ou Senha Inválidos' });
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
        return res.json({
            success: true,
            message: 'Usuário logado com sucesso!'
        });

    } catch (error) {
        console.log(error);
        return res.json({ sucess: false, message: 'Erro interno no servidor' });
    }
};

export const logout = async (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        return res.json({ sucess: true, message: 'Saiu da conta' })
    } catch (error) {
        return res.json({ sucess: false, message: error.message });
    }
}

//Manda o OTP ( codigo ) de verificação para o email do usuario.
export const sendVerifyOtp = async (req, res) => {
    try {
        const userID = req.userId;
        const user = await userModel.findById(userID);

        if (user.isAccountVerified) {
            return res.json({ success: false, message: " Conta já verificada!" })
        }
        const otp = String(Math.floor(100000 + Math.random() * 900000));
        user.verifyOtp = otp;
        user.verifyOtpExpireAt = Date.now() + 24 * 60 * 60 * 1000;
        await user.save();

        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: 'Código de verificação RHC',
            text: `Seu código de verificação é ${otp}, insira esse codigo para verificar. `
        }
        await transporter.sendMail(mailOptions);
        return res.json({ sucess: true, message: 'codigo de verificacao enviado ao Email' });


    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// verifica se o email está correto via jwt comparando id com otp enviado 
// referente a certo id, e se estiver, muda o user.isVerified de false para true.
export const verifyEmail = async (req, res) => {
    const { otp } = req.body;
    const userID = req.userId;

    if (!userID || !otp) {
        return res.json({ success: false, message: 'Código ou ID de Usuário errados.' }); s
    }
    try {
        const user = await userModel.findById(userID);
        if (!user) {
            {
                return res.json({ success: false, message: "Usuário não encontrado, tente novamente." });
            }
        }
        if (user.verifyOtp === '' || user.verifyOtp !== otp) {
            return res.json({ success: false, message: 'Código de verificação Inválido.' })
        }
        if (user.verifyOtpExpireAt < Date.now()) {
            return res.json({ success: false, message: 'Esse código de verificação expirou' });
        }

        user.isAccountVerified = true;
        user.verifyOtp = '';
        user.verifyOtpExpireAt = 0;

        await user.save();
        return res.json({ success: true, message: 'Email verificado com sucesso!' });

    } catch (error) {
        return res.json({ success: false, message: '' + error.message });

    }
}

//verifica se o usuario esta autenticado ou nao
export const isAuthenticated = async (req, res) => {
    try {
        console.log('logou, isAuthenticated')
        return res.json({ sucess: true });
    } catch (error) {
        console.log('nn logou isAuthenticated')
        return res.json({ success: false, message: 'UAI: ' + error.message });
    }
}
// Reset de senha
export const sendResetOtp = async (req, res) => {
    const { email } = req.body;

    if (!email || email == '') {
        return res.json({ success: false, message: 'Você precisa colocar o Email' });
    }
    try {
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: 'Usuário/Email Inválidos' })
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000));

        user.resetOtp = otp;
        user.resetOtpExpireAt = Date.now() + 15 * 60 * 1000;
        await user.save();

        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: 'Código de Alteração de Senha RHC',
            text: `Seu código de alteração é ${otp}; Use o codigo para alterar sua senha.`
        }
        await transporter.sendMail(mailOptions);
        return res.json({ sucess: true, message: 'codigo de alteração de enviado ao Email' });
    } catch (error) {
        return res.json({ success: false, message: `Houve um erro: UA:${error}` });
    }

}

// Resetar senha
export const resetPassword = async (req, res) => {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
        return res.json({ success: false, message: "Preencha todos campos corretamente" });
    }
    try {
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: 'Usuário/Email não encontrados' })
        }
        if (user.resetOtp === "" || user.resetOtp !== otp) {
            return res.json({ success: false, message: 'Código inválido, tente novamente.' });
        }
        if (user.resetOtpExpireAt < Date.now()) {
            return res.json({ success: false, message: 'Código expirado' });
        }
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        user.resetOtp = '';
        user.resetOtpExpireAt = 0;

        await user.save();

        return res.json({ success: true, message: 'Sua senha foi alterada com sucesso!' });

    } catch (error) {
        return res.json({ success: false, message: + 'Erro URP ' + error.message });
    }
}