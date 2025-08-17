import React from 'react'
import Styles from './InteractibleText.module.css'

const InteractibleText = (text,OnClick) => {
  return (
    <p className={'Invisible'} onClick={(OnClick)}>{text}</p>
  )
}

export default InteractibleText