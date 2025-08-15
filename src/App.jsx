import { useState } from 'react'
import './App.css'
import NavBar from './Components/NavBar/NavBar'
import { Route, Routes } from 'react-router-dom'
import { Home } from './Pages/Home/Home'
import { Video } from './Pages/Video/Video'

function App() {
  const [sideBar,setSideBar]=useState(true);

  return (
    <>
      <NavBar setSideBar={setSideBar}/>
      <Routes>
        <Route path='/' element={<Home sideBar={sideBar}/>}/>
        <Route path='/video/:catId/:vidId' element={<Video/>}/>
      </Routes>
    </>
  )
}

export default App
