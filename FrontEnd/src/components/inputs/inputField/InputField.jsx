import React from "react";
import Styles from "./InputField.styles.module.css";

function InputField({ type, placeholder, value, onChange }) {
  return (
    <input
      className={Styles.input}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
}

export default InputField;