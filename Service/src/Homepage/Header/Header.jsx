import React from 'react'
import Logo from './Logo'
import Icons from './Menu/Icons'



const Header = () => {
  return (
    <div className=' Header w-full  border-b-2 bg-sky-200 border-sky-100  flex items-center justify-between  fixed' >
        <Logo />
        <Icons />
      
    </div>
  )
}

export default Header