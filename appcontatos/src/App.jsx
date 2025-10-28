import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AppContatos from './components/AppContatos'
import Formulario from './components/Formulario'
import Menu from './components/Menu'
function App() {
  
  return (
    <BrowserRouter>
    <Menu />
    <Routes>
      <Route path= "/" element={<AppContatos/>} />
      <Route path= "/novo" element={<Formulario/>} />
      <Route path= "/editar/:id" element={<Formulario/>} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
