import React from 'react'
import Styles from './styles.module.css'
import BtnTertiary from '../../buttons/ButtonTertiary';
import UserBanner from '../../banner/UserBanner';

const BuildCard = ({ buildImg, buildDescription, buildTitle,buildFlair, buildPreco, buildLink,userName,
  userPhoto }) => {

    return (
        <div className={Styles.build}>
            <div className={Styles.buildInfo}>
                <img src={buildImg} alt='ops...não foi possivel carregar a imagem...' title='Build do usuario' />
                <a href='#Flair' rel='noopener noreferrer' title={`Build para ${buildFlair}`}>{buildFlair}</a>
                <h3 className={Styles.h3} title={buildTitle}>{buildTitle}</h3>
                <p className={Styles.buildDescription} title={buildDescription}>{buildDescription}</p>
                <p className={Styles.buildPreco} title={`O preço da build é de ${buildPreco}`}>{buildPreco}</p>
            </div>
            <div className={Styles.userInfo} >
                <UserBanner userName={userName} userPhoto={userPhoto} />
            </div>
        </div>
    )
}

export default BuildCard