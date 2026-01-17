import React, { useEffect, useState } from 'react'


const Service = () => {
    const scrollToView = () => {
        document.getElementById("Service")?.scrollIntoView({
            behavior:'smooth',
        });
    }
  



  return (
    <div>
        <button className="cursor-pointer" onClick={scrollToView}>Service</button>
    </div>
  )
}

export default Service