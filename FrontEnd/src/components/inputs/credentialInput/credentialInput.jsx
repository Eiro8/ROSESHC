import React from 'react'
import Styles from './credentialInput.styles.module.css'
const textInput = (classN,id,placeholder) => {
  return (
    <div className={Styles.inputBorder}>
        <input id={id} className={Styles.input} class={classN} placeholder={placeholder} >
        </input>
    </div>
  )
}

export default textInput;