import React from 'react'
import Home from './Home/Home'
import { Routes, Route } from 'react-router-dom'

import Forgot from './Forgot'
import OTP from './OTP'
import Signup from './Signup'
import Teacher from './Book/Teacher'
import Hair from './Book/Hair'
import Chef from './Book/Chef'
import Login from './Login'
import ChefSuccesful from './Book/ChefSuccesful'
import HairSuccesful from './Book/HairSuccesful'
import TeacherSuccesful from './Book/TeacherSuccesful'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/OTP" element={<OTP />} />
        <Route path="/Forgot" element={<Forgot />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/Teacher" element={<Teacher />} />
        <Route path="/Hair"  element={<Hair />} />
        <Route path="/Chef" element={<Chef />} />
        <Route path="/ChefSuccesful" element={<ChefSuccesful />} />
        <Route path="/Hairsuccesful" element={ <HairSuccesful />} />
        <Route path="/TeacherSuccesful" element={ <TeacherSuccesful />} />
       
      </Routes>
    </div>
  )
}

export default App
