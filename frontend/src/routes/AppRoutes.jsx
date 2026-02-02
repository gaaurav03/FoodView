import React from 'react'
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import UserLogin from '../pages/auth/UserLogin';
import UserRegister from '../pages/auth/UserRegister';
import FoodPartnerLogin from '../pages/auth/FoodPartnerLogin';
import FoodPartnerRegister from '../pages/auth/FoodPartnerRegister';

const AppRoutes = () => {
  return (
    <Router>
        <Routes>
            <Route path="/user/register" element={<UserRegister />}/>
            <Route path="/user/login" element={<UserLogin />}/>
            <Route path="/food-partner/register" element={<FoodPartnerRegister />}/>
            <Route path="/food-partner/login" element={<FoodPartnerLogin />}/>
            
        </Routes>
    </Router>
  )
}

export default AppRoutes
