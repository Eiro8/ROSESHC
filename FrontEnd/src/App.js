import React from 'react'
import { Routes, Route } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Home from './pages/Home/home.jsx';
import Login from './pages/Authentication/Login/login.jsx';
import EmailVerify from './pages/Authentication/emailVerify/emailVerify.jsx';
import ResetPassword from './pages/Authentication/resetPassword/ResetPassword.jsx';
import Builder from './pages/Builder/index.jsx';


function App() {

  return (

    <div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        rtl={false}
        draggable={false}
        theme="dark"
      />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/verificação' element={<EmailVerify />} />
        <Route path='/trocar-senha' element={<ResetPassword />} />
        <Route path='/builder' element={<Builder />} />
      </Routes>
    </div>



  );
}

export default App;
