import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../componets/Navbar'
import {useSelector} from "react-redux"
// import Loader from "../componets/Loader"
import Login from './Login'
const Layout = () => {
  const {user,loading}=useSelector((state)=> state.auth)
  if(loading) return null;
  return (
    <div>
      {
        user ? (<div className='min-h-screen bg-gray-50'>
      <Navbar/>
      <Outlet/>
    </div> ) :<Login/>
      }
    

    </div>
   
  )
}

export default Layout