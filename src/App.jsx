import React from 'react'
import Header from './components/Header/Header'
import { Route , Routes , BrowserRouter } from 'react-router-dom'
import Account from "./components/Account/Account";
import Register from "./components/Register/Register";

function App() {
  return (
    <BrowserRouter>
    <div className='App'>
        <Header/>
        <Routes>
        <Route path="/Account" element={<Account />} />
        <Route path="/qeydiyyat" element={<Register />} />

        
      </Routes>
    </div>
    </BrowserRouter>
  )
}

export default App
