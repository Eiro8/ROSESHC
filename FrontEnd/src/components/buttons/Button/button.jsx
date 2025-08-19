import React from "react";
import styles from "./styles.module.css";

const Button = ({ text, onClick, type = "button", variant = "primary" }) => {
  const variants = {
    primary: styles.primary,
    secondary: styles.secondary,
    tertiary: styles.tertiary,
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${styles.button} ${variants[variant]}`}
    >
      <span className={styles.text}>{text}</span>
    </button>
  );
};

export default Button;
