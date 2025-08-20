import React from "react";
import styles from "./styles.module.css";

const LinkButton = ({ link, text, target, variant = "primary" }) => {
  const variants = {
    primary: styles.primary,
    secondary: styles.secondary,
    tertiary: styles.tertiary,
  };

  return (
    <a
      href={link}
      rel="noopener noreferrer"
      target={target}
      className={`${styles.button} ${variants[variant]}`}
    >
      <span className={styles.text}>{text}</span>
    </a>
  );
};

export default LinkButton;
