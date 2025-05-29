import React from 'react'
import styles from './styles.module.css'
import img from '../../assets/intel.png'

const Anuncio = ({}) => {
return (
    <div className={styles.anuncio}>
        <img src={img} alt='"Anúncio decorativo"' />

        {/* codigo real de anuncio, so usar na fase FINAL de desenvolvimento.
        <ins className="adsbygoogle"
          style={{ display: 'block', width: '100%', height: '200px' }}
          data-ad-client="ca-pub-xxxxxxxxxxxxxxxx"
          data-ad-slot="yyyyyyyyyy"
          data-ad-format="auto"
          data-full-width-responsive="true"></ins>

          */}
      </div>
  )
}


export default Anuncio