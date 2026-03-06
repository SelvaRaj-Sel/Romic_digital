import { useState, useEffect } from 'react'
import './App.css'
import Nav from './components/Nav'
import { DefaultProvider } from './context/Default_context'
import Hero from './components/Hero'
import Service from './components/Service'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'


function App() {
  
  const [dark, setDark] = useState(true);

  

  return (
    <DefaultProvider dark={dark} setDark={setDark}>
      <Nav/>
      <Hero/>
      <Service/>
      <Portfolio/>
      <Contact/>
    </DefaultProvider>
  )
}

export default App
