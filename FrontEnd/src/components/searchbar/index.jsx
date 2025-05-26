import React, { useState } from 'react';
import styles from './styles.module.css'
import { IoMdSearch } from "react-icons/io";
import { IoMdClose } from "react-icons/io";

const SearchBarFull = ({ placeholder, type }) => {

  const [pesquisa, setPesquisa] = useState('');

  const handlePesquisar = () => {
    console.log('Pesquisando:', pesquisa);
    // adicionar lógica de busca
  };


  return (
    <div className={styles.SearchBarFull}>
      <button className={styles.pesquisa} onClick={handlePesquisar}>
        <IoMdSearch size={20} />
      </button>
      <input className={styles.input}
        placeholder={placeholder}
        type={type}
        value={pesquisa}
        onChange={(e) => setPesquisa(e.target.value)}
      />
      <IoMdClose size={20} />
      <div className={styles.barra}>|</div>
    </div >
  )
}

export default SearchBarFull