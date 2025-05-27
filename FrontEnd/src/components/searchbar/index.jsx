import React, { useState } from 'react';
import styles from './styles.module.css';
import { IoMdSearch, IoMdClose } from 'react-icons/io';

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
      <button 
        className='BtnSvg' 
        onClick={handlePesquisar} 
        aria-label="Pesquisar"
        title="Pesquisar"
      >
        <IoMdSearch size={20} />
      </button>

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
        <button 
          className='BtnSvg' 
          onClick={deletePesquisa}
          aria-label="Limpar busca"
          title="Limpar"
        >
          <IoMdClose size={20} />
        </button>
      )}
    </div>
  );
};

export default SearchBarFull;