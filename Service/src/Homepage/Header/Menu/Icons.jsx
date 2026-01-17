import React from 'react'
import Home from './Home'
import Service from './Service'
import Contact from './Contact'
import Login from './Login'


const Icons = () => {
  return (
    <div className=' flex sm:gap-10 gap-2 mr-4  '>
    <div className=' sm:gap-10 gap-2 mr-4 md:flex hidden'>
        <Home />
        <Service />
        <Contact /></div>
        <Login />
       






    </div>
  )
}

export default Icons