import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import './index.css'
import Register from './components/Register';
import Login from './components/Login';
import Home from './components/Home';
import Category from './components/Category';
import Stock from './components/Stock';
import Dashboard from './components/Dashboard';
import Members from './components/Members';
import 'bootstrap-icons/font/bootstrap-icons.css';

// import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <Router>
        <ToastContainer />
        <Routes>
          <Route path='/' element={<Register/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/home' element={<Home/>} />
          <Route path='/stock' element={<Stock/>} />
          <Route path='/category' element={<Category/>} />
          <Route path='/dashboard' element={<Dashboard/>} />
          <Route path='/members' element={<Members/>} />
        </Routes>
      </Router>

      
  </StrictMode>,
)
