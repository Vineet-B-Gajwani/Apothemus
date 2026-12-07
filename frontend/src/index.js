import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css';
import HomePage from './landing page/home/HomePage';
import Signup from "./landing page/signup/Signup";
import Login from "./landing page/login/Login";
import Aboutpage from "./landing page/about/Aboutpage";
import ProductPage from "./landing page/products/ProductsPage";
import Pricingpage from './landing page/pricing/Pricingpage';
import SupportPage from './landing page/support/SupportPage';
import Navbar from './landing page/Navbar';
import Footer from './landing page/Footer';
import NotFound from './landing page/NotFound';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/about" element={<Aboutpage/>}/>
      <Route path="/products" element={<ProductPage/>}/>
      <Route path="/pricing" element={<Pricingpage/>}/>
      <Route path="/support" element={<SupportPage/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Routes>
    <Footer/>
  </BrowserRouter>
);
