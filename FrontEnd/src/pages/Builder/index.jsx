import React from 'react'
import styles from './Builder.module.css'
import NavBar from '../../sections/NavBar/NavBar'
import SearchBarFull from '../../components/inputs/InputSearchBar'
import ButtonSVG from '../../components/buttons/ButtonSVG'
import { BsGpuCard } from "react-icons/bs";


const Builder = () => {




  const componentesBuild = [
    {
      Nome: 'GPU',
      onClick: () => (''),
      SVG: <BsGpuCard />
    },
    {
      Nome: 'GPU',
      onClick: '()',
      SVG: <BsGpuCard />
    },
    {
      Nome: 'GPU',
      onClick: '()',
      SVG: <BsGpuCard />
    },
    {
      Nome: 'GPU',
      onClick: '()',
      SVG: <BsGpuCard />
    },
    {
      Nome: 'GPU',
      onClick: '()',
      SVG: <BsGpuCard />
    },
    {
      Nome: 'GPU',
      onClick: '()',
      SVG: <BsGpuCard />
    },
  ]

  return (
    <>
      <NavBar />
      <main className={styles.content}>
          <section className={`${styles.box} ${styles.filter}`}></section>
          <section className={`${styles.box} ${styles.components}`}></section>
          <section className={`${styles.box} ${styles.performance}`}></section>
      </main>

    </>
  )

}

export default Builder