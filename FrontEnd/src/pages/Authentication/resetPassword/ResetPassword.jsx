import React, { useState } from 'react'
import styles from './resetPassword.styles.module.css'
import NavBar from '../../../sections/NavBar/NavBar'
import Footer from '../../../sections/Footer/Footer'



const ResetPassword = () => {

  const [otp,setOtp] = useState('');


  return (
    <div className={styles.wrap}>
      <NavBar />

      <div className={styles.registerBox}>
        




      </div>

      <Footer />
    </div>
  )
}


export default ResetPassword