import React from 'react'
import Dashboard from './components/Dashboard'
import Header from './components/Header'
import UserAdd from './components/UserAdd'
import { Routes, Route } from 'react-router'

function App() {


  return (
    <>
     <Header />
     <Routes>
       <Route path='/' element={<Dashboard />} />
       <Route path='/UserAdd' element={<UserAdd />} />
     </Routes>
    </>
  )
}

export default App
