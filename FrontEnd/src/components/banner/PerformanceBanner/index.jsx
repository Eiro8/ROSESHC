import React from 'react'
import styles from './styles.module.css'

const PerformanceBanner = ({FPS,Img}) => {

  return (
    <div className={styles.PerformanceDiv}>
        <img className={styles.img} src={Img} alt='Imagem Indisponivel' />
        <div className={styles.FPSWrapper}>
        <p className={styles.FPS}>{FPS}</p>
        <p>FPS</p>
        </div>
    </div>
  )
}

export default PerformanceBanner