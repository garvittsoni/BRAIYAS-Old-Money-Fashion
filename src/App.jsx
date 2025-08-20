
import React from 'react'
// import Navbar from 'src/components/jsx/Navbar.jsx'
import Navbar from "./components/jsx/Navbar";
import S1 from "./components/jsx/S1";
import Cards from './components/jsx/Cards';
import Bloges from './components/jsx/Bloges';
import Accordian from './components/jsx/Accordian';



const App = () => {
  return (
    <>
      <Navbar />
      <div id="home">
        <S1 />
      </div>
      <div id="cards">
        <Cards />
      </div>
      <div id="bloges">
        <Bloges />
      </div>
      <div id="accordian">
        <Accordian />
      </div>
      {/* <div id="contact" className="h-screen flex items-center justify-center bg-gray-200"/>
        <h1>Contact Section</h1> */}
    </>
  )
}

export default App
