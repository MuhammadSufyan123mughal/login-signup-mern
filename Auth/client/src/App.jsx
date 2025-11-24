import { useState } from 'react'
import { ToastContainer } from "react-toastify"
import {BrowserRouter, Routes, Route, Link} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import Signup from './Signup'
import Login from './Login'
import Home from './Home'


function App() {
  return (
    <BrowserRouter>
    <ToastContainer position='top-right' autoClose={1500} />
    <Routes>
      <Route path='/register' element={<Signup />}></Route>
      <Route path='/login' element={<Login />}></Route>
       <Route path='/home' element={<Home />}></Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App


