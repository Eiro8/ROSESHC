import React from 'react'
import Styles from './styles.module.css'
import UserBanner from '../../banner/UserBanner';
import PerformanceBanner from '../../banner/PerformanceBanner';
import RosesHC from '../../../assets/RosesArt.jpg'
import LinkBtnSecundario from '../../links/ButtonLinks/ButtonSecondary/index';

const BuildCard = ({ buildImg, buildTitle, buildFlair, buildPreco, buildLink, userName,
    userPhoto }) => {

    return (
        <div className={Styles.build}>
            <div className={Styles.userInfo} >
                <p> Build criada por: </p>
                <UserBanner userName={userName} userPhoto={userPhoto} />
            </div>
            <div className={Styles.buildInfo}>
                <img className={Styles.img} src={buildImg} alt='ops...não foi possivel carregar a imagem...' title='Build do usuario' />
                <div className={Styles.titlewrap}>
                    <a className={Styles.flair} href='#Flair' rel='noopener noreferrer' title={`Build criada para ${buildFlair}`}>{buildFlair}</a>
                    <h3 className={Styles.titulo} title={buildTitle}>{buildTitle}</h3>
                </div>
                <div className={Styles.buildPerformance}>
                    <PerformanceBanner /><PerformanceBanner /><PerformanceBanner /><PerformanceBanner />
                </div>
                <p className={Styles.preco} title={`O preço da build é de ${buildPreco}`}> R$: {buildPreco}</p>
            </div>
            <LinkBtnSecundario link={buildLink} text={'Ver Build'} />
        </div>
    )
}

export default BuildCard