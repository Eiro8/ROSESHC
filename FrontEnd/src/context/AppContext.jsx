import { createContext, useEffect, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from "axios";

export const AppContent = createContext()

export const AppContextProvider = (props) => {

    const backendUrl = process.env.REACT_APP_BACKEND_URL;
    const [isLoggedin, setIsLoggedin] = useState(false);
    const [userData, setUserData] = useState(null);


    const getAuthState = async () => {
        try {
            const {data} = await axios.get(backendUrl + '/api/auth/autenticado', {withCredentials:true})
            if(data.success){
                setIsLoggedin(true)
                await getUserData();
            }


        } catch (error) {
            toast.error(error.message)

        }
    }
    const getUserData = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/user/data', {withCredentials:true})
            data.success ? setUserData(data.userData) : toast.error(data.message)

        } catch (error) {
            toast.error(error.message || "Erro inesperado")
        }

    }
    //checando o estado de autenticacao do user vgb
    useEffect(() => {
        getAuthState();
    }, [])

    const value = {
        backendUrl,
        isLoggedin,
        setIsLoggedin,
        userData,
        setUserData,
        getUserData
    }

    return (
        <AppContent.Provider value={value}>
            {props.children}
        </AppContent.Provider>
    )
}