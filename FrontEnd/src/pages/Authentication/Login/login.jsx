import React, { useContext, useState } from 'react';
import styles from './login.styles.module.css';
import axios from 'axios'
import InputField from '../../../components/inputs/inputField/InputField.jsx';
import Button from '../../../components/buttons/Button/button.jsx';
import ButtonSVG from '../../../components/buttons/ButtonSVG/index.jsx'
import NavBar from '../../../sections/NavBar/NavBar.jsx'
import { IoMdContact, IoMdClose, IoMdEye, IoMdEyeOff } from "react-icons/io";
import { RiLockPasswordLine } from "react-icons/ri";
import { MdEmail } from "react-icons/md";
import { siteConfig } from '../../../config/siteConfig.js'
import { useNavigate } from 'react-router-dom';
import { AppContent } from '../../../context/AppContext.jsx';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
    // usado para navegar entre paginas
    const navigate = useNavigate();
    const { backendUrl, setIsLoggedin, getUserData, setUserData } = useContext(AppContent)
    const [state, setState] = useState('Sign Up');

    // consts dos user inputs
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmationPassword, setConfirmationPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmationPassword, setShowConfirmationPassword] = useState(false);
    const [Uerror, setUError] = useState('');

    //verificacao do nome do user
    const handleNameChange = (e) => {
        const value = e.target.value;
        setName(value);

        // validação simples: só letras, números e underline, 3-15 chars
        const valid = /^[a-zA-Z0-9_]{3,15}$/.test(value);
        if (!valid) {
            setUError('Seu nome deve ter 3-15 caracteres e conter apenas letras, números ou _');
        } else {
            setUError('');
        }
    };


    //validador de form (nome,email,senha)
    const validateForm = () => {
        if (state === 'Sign Up') {
            if (!/^[a-zA-Z0-9_]{3,15}$/.test(name)) {
                toast.error('Nome inválido: use de 3 a 15 caracteres e apenas letras, números ou _');
                return false;
            }
            if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/.test(password)) {
                toast.error("Senha inválida: mínimo 6 caracteres, ao menos 1 maiúscula, 1 número e 1 símbolo");
                return false;
            }
            if (password !== confirmationPassword) {
                toast.error("Senha e confirmação não coincidem");
                return false;
            }
        } else {
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                toast.error("Email inválido");
                return false;
            }
            if (!password) {
                toast.error("Digite sua senha");
                return false;
            }
        }
        return true;
    }

    //ligacao ao backend, handler de forms logger de erros
    const handleSubmit = async (e) => {

        e.preventDefault();
        if (!validateForm()) return; // se o user nao passar na validação, nao envia.

        try {
            axios.defaults.withCredentials = true;
            if (state === 'Sign Up') {
                //manter backendurl em concordancia com o url do backend, definido no .env 
                const response = await axios.post(backendUrl +
                    '/api/auth/registro', { name, email, password });

                //register
                if (response.data.success) {
                    setIsLoggedin(true);
                    getUserData();

                    navigate('/');
                } else {
                    toast.error(response.data.message);
                }

            } else {

                //login
                const response = await axios.post(backendUrl + '/api/auth/login', { email, password });

                if (response.data.success) {
                    setIsLoggedin(true);
                    getUserData();
                    setUserData(response.data.userData);
                    navigate('/');
                } else {
                    toast.error(response.data.message);
                }
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || "Erro inesperado");
        }


    };

    // navigates
    const handleForgotPassword = () => {
        navigate('/trocar-senha');
    };



    return (
        <div className={styles.page}>
            <NavBar />
            <div className={styles.container}>
                <div className={styles.wrapper}>
                    <div className={styles.loginWrapper}>

                        {/* titulo da pag e subtitl */}
                        <h1> Entre na <span className={styles.companyName}>{siteConfig.Name}</span></h1>
                        <h4 className={styles.title}>{state === 'Sign Up' ? 'Crie uma conta' : 'Entre em sua conta'} para prosseguir.</h4>
                        <div className={styles.boxWrapper}>
                            {state === 'Login' && (
                                <div className={styles.auth}>
                                    <button>ENTRAR COM GOOGLE</button>
                                    <button>ENTRAR COM REDDIT</button>
                                </div>
                            )}

                            {/* inputs do usuario login,senha,email */}
                            <form className={styles.login} onSubmit={handleSubmit}>

                                {/* Input do nome do usuario */}
                                {state === 'Sign Up' && (
                                    <div className={styles.inputField}>
                                        <IoMdContact size={25} />
                                        <InputField
                                            type="text"
                                            name="nome"
                                            placeholder="Digite seu nome de usuario"
                                            value={name}
                                            onChange={handleNameChange}
                                            required
                                        />

                                        <ButtonSVG
                                            svg={<IoMdClose />}
                                            title={'Limpar campo de digitação de nome'}
                                            onClick={() => (setName(''))}
                                        />

                                    </div>
                                )}
                                {/* Input email */}
                                <div className={styles.inputField}>
                                    <MdEmail size={25} />
                                    <InputField
                                        type="email"
                                        placeholder="Digite seu email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                    <ButtonSVG
                                        svg={<IoMdClose />}
                                        title={'Limpar campo de digitação de email'}
                                        onClick={() => (setEmail(''))}
                                    />
                                </div>
                                {/* Input senha */}
                                <div className={styles.inputField}>
                                    <RiLockPasswordLine size={25} />
                                    <InputField
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Digite sua senha"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                    <ButtonSVG
                                        svg={showPassword ? <IoMdEyeOff /> : <IoMdEye />}
                                        title={showPassword ? "Esconder senha" : "Mostrar senha"}
                                        onClick={() => setShowPassword(!showPassword)}
                                    />
                                </div>
                                {/* Input confirmação de senha */}
                                {state === 'Sign Up' && (
                                    <div className={styles.inputField}>
                                        <RiLockPasswordLine size={25} />
                                        <InputField
                                            type={showConfirmationPassword ? 'text' : 'password'}
                                            placeholder="confirme sua senha"
                                            value={confirmationPassword}
                                            onChange={(e) => setConfirmationPassword(e.target.value)}
                                            required
                                        />
                                        <ButtonSVG
                                            svg={showConfirmationPassword ? <IoMdEyeOff /> : <IoMdEye />}
                                            title={showConfirmationPassword ? "Esconder senha" : "Mostrar senha"}
                                            onClick={() => setShowConfirmationPassword(!showConfirmationPassword)}
                                        />

                                    </div>
                                )}

                                {/* Link Esqueceu a senha */}
                                {state === 'Login' && (
                                    <div className={styles.forgotPassword} onClick={handleForgotPassword} tabIndex={0} role="button" onKeyDown={(e) => e.key === 'Enter' && handleForgotPassword()}>
                                        Esqueceu a senha?
                                    </div>)}
                                <Button variant='primary' type={'submit'} text={state === 'Sign Up' ? 'Criar' : 'Entrar'} />


                            </form>

                            {/* texto de logar ou registrar */}
                            <div className={styles.division} />
                            {state === 'Sign Up' ?
                                (<div className={styles.alert}>
                                    <p>Já tem uma conta? <span onClick={() => setState('Login')} className={styles.span}>
                                        Entre!
                                    </span>
                                    </p>
                                </div>)
                                :
                                (<div className={styles.alert}>
                                    <p>Ainda não tem uma conta?
                                        <span onClick={() => setState('Sign Up')} className={styles.span}>
                                            <> </>Crie uma!
                                        </span>
                                    </p>
                                </div>)
                            }
                        </div >


                        {/* div bannerWrapper, contem banner que ainda nao tenho */}

                    </div >
                    <div className={styles.bannerWrapper}>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Login;