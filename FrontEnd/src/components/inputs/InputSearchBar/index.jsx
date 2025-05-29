import React, { useState } from 'react';
import styles from './styles.module.css';
import { IoMdSearch, IoMdClose } from 'react-icons/io';
import ButtonSVG from '../../buttons/ButtonSVG';

const SearchBarFull = ({ placeholder, onSearch }) => {
  const [pesquisa, setPesquisa] = useState('');

  const handlePesquisar = () => {
    if (onSearch) {
      onSearch(pesquisa); // Chama a função que veio como prop
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handlePesquisar();
    }
  };

  const deletePesquisa = () => {
    setPesquisa('');
    if (onSearch) {
      onSearch(''); 
    }
  };

  return (
    <div className={styles.SearchBarFull}>
      <ButtonSVG title={"Pesquisar"} onClick={handlePesquisar} svg={<IoMdSearch size={20} />} />
      <input
        className={styles.input}
        placeholder={placeholder}
        type='text'
        spellCheck={false}
        value={pesquisa}
        onChange={(e) => setPesquisa(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      {pesquisa && (
        <ButtonSVG title={"Limpar caixa de pesquisa"} onClick={deletePesquisa} svg={<IoMdClose size={20} />} />
      )}
    </div>
  );
};

export default SearchBarFull;