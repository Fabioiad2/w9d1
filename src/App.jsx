import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Button from './components/Button'
import Logo from './assets/img/reactLogo.png'
import webDev from './assets/img/webDev.png'
import Img from './components/Img'

function App() {

  return <>
    <Button>Primo Bottone</Button>
    <Button>Secondo Bottone</Button>

    <Img sorgente={Logo} alt='testo alternativo'/>
    <Img sorgente={webDev} alt='testo alternativo 2'/>
    </>
    
  
}

export default App
