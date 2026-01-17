import React, { useEffect, useState } from 'react'


const Home = () => {
    const scrollToView = () => {
        document.getElementById("Home")?.scrollIntoView({
            behavior:'smooth',
        });
    }
   



  return (
    <div>
        <button className="cursor-pointer" onClick={scrollToView}>Home</button>
    </div>
  )
}

export default Home