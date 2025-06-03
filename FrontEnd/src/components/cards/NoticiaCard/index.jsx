import React from 'react'
import styles from './styles.module.css'
import TitleWrapper from '../../banner/TitleWrapper'

export const NoticiaCard = ({ noticiaImg, noticiaLink, noticiaTitle, noticiaFlair, noticiaFlairLink, noticiaText }) => {


    return (
        <a className={styles.noticia} href={noticiaLink} type='link' target='blank' title={noticiaText} >
            <img className={styles.img} src={noticiaImg} alt='oops... não foi possivel carregar a imagem' />
            <div className={styles.noticiaContent}>
                <TitleWrapper flair={noticiaFlair} flairLink={noticiaFlairLink} title={noticiaTitle} />
                <p className={styles.text}>{noticiaText}</p>
            </div>
        </a>
    )
}
export default NoticiaCard