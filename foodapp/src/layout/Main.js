import React, { useContext } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../Components/Navbar.jsx'
import "../App.css"
import Footer from '../Components/Footer.jsx'
import { AuthContext } from '../contexts/AuthProvider.js'
import LoadingSpinner from '../Components/LoadingSpinner.jsx'
const Main = () => {
  const {user,loading}=useContext(AuthContext);
  return (
    <div>
      {
      loading ? <LoadingSpinner/> : <div>
       
    <Navbar/>
   <div className="min-h-screen"> <Outlet/> </div>
    <Footer/>
    
        </div>
    } 
    </div>
  )
}

export default Main
