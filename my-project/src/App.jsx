import { useState } from 'react'
import NavBar from './Components/NavBar'
import Banner from './Components/Banner'
import Card from './Components/Card'
import Footer from './Components/Footer'
import Form from './Components/Form'
import NavBar2 from './Components/NavBar2'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NavBar />
      <Banner/>
      <Card/>
      <NavBar2/>
      <Form/>
      <Footer/>
      
    </>
  )
}

export default App
