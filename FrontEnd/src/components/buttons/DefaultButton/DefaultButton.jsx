import React from 'react';
import styles from './DefaultButton.styles.module.css';

const DefaultButton = ({ children, onClick, type = 'button', disabled = false }) => {
    return (
        <button
            type={type}
            className={styles.button}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
};

export default DefaultButton;
