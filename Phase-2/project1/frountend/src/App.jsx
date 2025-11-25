import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css';
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import { EventProvider } from './context/EventContect'
import Weclome from './pages/WELCOME'
import Login from './pages/Login';
import Register from './pages/Register';
import Navbar from "./Component/Navebar"
import Formportfolio from './pages/Formportfolio'
import PortfolioPreview from './pages/PortfolioPreview'

function App() {
 
  return (
   <EventProvider>
    <Router>
      <Navbar />
      <Routes >
         <Route path='/' element={<Weclome/>}/>
         <Route path='/login' element={<Login/>} />
         <Route path='/register' element={<Register/>}/>
         <Route path='/formportfolio' element={<Formportfolio/>}/>
         <Route path='/portfolioPreview' element={<PortfolioPreview/>}/>
      </Routes>
    </Router>
   </EventProvider>
  
  )
}

export default App
