import React from 'react'
import styles from "./styles.module.css"
import { IoMdAdd } from "react-icons/io";

const VerMais = (props) => {


    return (
        <a href={props.link} target='_blank' rel="noopener noreferrer">
            <div className={styles.verMais}>
                <button className={styles.a}>
                    <IoMdAdd />
                    Ver Mais
                </button>
            </div>
        </a >
    )
}

export default VerMais