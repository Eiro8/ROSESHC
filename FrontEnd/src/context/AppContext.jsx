import { createContext, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from "axios";

export const AppContent = createContext()

export const AppContextProvider = (props) => {

    const backendUrl = process.env.REACT_APP_BACKEND_URL;
    const [isLoggedin, setIsLoggedin] = useState(false);
    const [userData, setUserData] = useState(false);


    const getAuthState = async () => {
        try {
            const {data} = await axios.get(backendUrl + '/api/auth/autenticado')


        } catch (error) {
            toast.error(data.message)

        }
    }
    const getUserData = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/user/data')
            data.sucess ? setUserData(data.userData) : toast.error(data.message)

        } catch (error) {
            toast.error(error.response?.data?.message || error.message || "Erro inesperado")
        }

    }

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