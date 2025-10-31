import { useState } from 'react'

import './App.css'
import Layout from './components/Layout'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Contact from './pages/Contact'
import Courses from './pages/Courses'
import Projects from './pages/projects'
import Home from './pages/Home'

function App() {
 

  return (

    <div className='App'>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
          <Route path='/projects' element={<Projects/>}/>
            <Route path='/contact' element={<Contact/>}/>
              <Route path='/courses' element={<Courses/>}/>
      </Routes>
      </BrowserRouter>
 
    </div>
  )
}

export default App
