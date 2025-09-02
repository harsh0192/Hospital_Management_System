import React from 'react'
import Hero from '../components/Hero.jsx'
import Biography from '../components/Biography.jsx'
import Department from '../components/Department.jsx'
import MessageForm from '../components/MessageForm.jsx'

function Home() {
  return (
   <>
   
    <Hero title={"Welcome to ZeeCare Medical Insititute | Your Trusted Healthcare provider"} imageUrl={"/hero.png"}/>
    <Biography imageUrl={"/about.png"}/>
    <Department/>
    <MessageForm/>
    



   </>
  )
}

export default Home