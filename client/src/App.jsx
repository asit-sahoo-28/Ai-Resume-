import React, { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './assets/pages/Home'
import Layout from './assets/pages/Layout'
import Dashboard from './assets/pages/Dashboard'
import ResumeBuilder from './assets/pages/ResumeBuilder'
import Preview from './assets/pages/Preview'
import Login from './assets/pages/Login'
import { useDispatch } from 'react-redux'
import api from './configs/api'
import { login, setLoding } from './app/features/authSlic'
import {Toaster} from "react-hot-toast"
const App = () => {
  const dispatch=useDispatch()

  const getUserData=async()=>{
    const token=localStorage.getItem("token")

    try {
      if(token){
        const {data}=await api.get("/api/users/data",{headers:{Authorization:token}})
        if(data.user){
          dispatch(login({token,user:data.user}))
        }
        dispatch(setLoding(false))
      }else{
        dispatch(setLoding(false))
      }
    } catch (error) {
      dispatch(setLoding(false))
      console.log(error.message)
    }
  }
  useEffect(()=>{
    getUserData()
  },[])
  return (
<>
<Toaster/>
<Routes>
  <Route path='/' element={<Home/>}/>

  <Route path='app' element={<Layout/>}>
   <Route index element={<Dashboard/>}/>
   <Route path="builder/:resumeId" element={<ResumeBuilder/>}/>
 </Route>

 <Route path='view/:resumeId' element={<Preview/>}/>
 
 
</Routes>
</>
  )
}

export default App





