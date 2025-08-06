import React from 'react'
import { Routes, Route} from 'react-router-dom'



import Home from './pages/Home/home.jsx';
import Login from './pages/Authentication/Login/login.jsx';
import EmailVerify from './pages/Authentication/emailVerify/emailVerify.jsx';
import ResetPassword from './pages/Authentication/resetPassword/ResetPassword.jsx';


function App() {

  return (

    <div>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/login' element={<Login />} />
        <Route path='/verificação' element={<EmailVerify />} />
        <Route path='/trocar-senha' element={<ResetPassword />} />
      </Routes>
    </div>



  );
}

export default App;
