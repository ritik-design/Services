import React, { useEffect, useState } from 'react'


const Contact = () => {
    const scrollToView = () => {
        document.getElementById("Contact")?.scrollIntoView({
            behavior:'smooth',
        });
    }
   



  return (
    <div>
        <button className="cursor-pointer" onClick={scrollToView}>Contact</button>
    </div>
  )
}

export default Contact