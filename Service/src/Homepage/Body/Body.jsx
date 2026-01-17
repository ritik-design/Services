import React from 'react'

      import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaCoffee } from "react-icons/fa";
      import { CiDeliveryTruck } from "react-icons/ci";


const Body = () => {
  return (
    <div className='Back  w-full  '>
      <div className='Word w-full max-w-6xl mx-auto flex flex-col py-10' id="Home">

      <h1 className='Word   font-semibold text-gray-700  ml-2'>Book Your <br /> Appointment Online</h1>

      <h1 className='  ml-2  text-[0.85rem] md:text-[20px] font-semibold text-gray-700 mb-2 '>Fast and easy Scheduling</h1>
      <button className='  ml-3 bg-[#2F80ED]  text-[20px]  text-white  w-30 py-1 sm:py-2  text-center rounded-[3px] cursor-pointer' >Book Now</button>
     <div className='text-center text-gray-700 font-bold md:text-3xl sm:text-2xl xl sm:mt-30 sm:mb-5  mt-10 mb-5' id="Service">Our Services</div>
     <div className=' max-w-6xl w-full flex justify-center mx-auto'>
     <div className='grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3   w-full justify-items-center-safe mb-5 '>
      <div className='w-75 h-70  border border-sky-100 shadow-[0_10px_30px_rgba(0,0,0,0.08)] rounded-2xl m-2 p-6 bg-[#ffffff] transition-all duration-300 ease-in-out
     hover:transform hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)]'>
        {/* 1st box */}
        <div className='flex justify-baseline '>
          <img src="/image4.png" alt="logo" className='h-15 w-15 rounded-full' />
          <div>
          <h1 className='text-[24px] font-bold text-[#2563Eb] mt-2 ml-2'>Tuttion Teacher</h1>
          <p className='text-[12px] ml-3 text-[#0EA5E9] font-bold'>Quality Teaching At Home</p>

          </div></div>
          <div>
            <h1 className='text-[16px] text-[#1E293B] mt-8 '>Book trusted offline teachers easily for personalized, face-to-face learning. </h1>
          </div>
          <div className='text-center flex justify-center '>
            <button className='px-6 py-2 bg-[#2F80ED] text-[20px] text-center text-white mt-5 rounded-[5px] hover:opacity-90'><a href="./Teacher">Book Now</a></button> </div></div> 
       {/*  2nd box*/}
        <div className='w-75 h-70  border border-sky-100 shadow-[0_10px_30px_rgba(0,0,0,0.08)] rounded-2xl m-2 p-6 bg-[#ffffff] transition-all duration-300 ease-in-out
     hover:transform hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)]'>
        <div className='flex justify-baseline'>
          <img src="/Hair.png" alt="logo" className='h-15 w-15 rounded-full' /><div>
          <h1 className='text-[20px] font-bold  text-[#2563EB] mt-2 ml-2'>Haircut and styling</h1>
          <p className='text-[12px] ml-3 text-[#0EA5E9] font-bold'>Schedule Your Haircut Now</p></div></div>
          <div>
            <h1 className='text-[16px] text-gray-900 mt-8'>Book online to save time and access trusted professionals easily and saves valuable time. </h1>
          </div>
          <div className='text-center flex justify-center '>
            <button className='px-6 py-2 bg-[#2F80ED] text-[20px] text-center text-white mt-5 rounded-[5px] hover:opacity-90'><a href="./Hair">Book Now</a></button> </div></div>
             {/*3rd box  */}
        <div className='w-75 h-70  border border-sky-100 shadow-[0_10px_30px_rgba(0,0,0,0.08)] rounded-2xl m-2 p-6 bg-[#ffffff] transition-all duration-300 ease-in-out
     hover:transform hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)]'>
        <div className='flex justify-baseline'>
          <img src="/Chef.png" alt="logo" className='h-15 w-15 rounded-full' />
          <div>
          <h1 className='text-[24px] font-semibold text-[#2563EB] mt-2 ml-2'>Personal Chef</h1>
          <p className='text-[12px] ml-3 text-[#0EA5E9] font-semibold'>Professional Chef At Home</p></div> </div>
          <div>
            <h1 className='text-[16px] text-gray-900 mt-8'>Hire professional chefs online for convenient, hygienic home-cooked food. </h1>
          </div>
          <div className='text-center flex justify-center '>
            <button className='px-6 py-2 bg-[#2F80ED] text-[20px] text-center text-white mt-5 rounded-[5px] hover:opacity-90'><a href="./Chef">Book Now</a></button> </div>
       
        
        
        </div> 
      </div>
   
     </div>
      </div>
    
          <div className=" w-full bg-white px-4 py-20 flex justify-center items-center" id="Contact">
            
            <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 bg-gray-50 rounded-2xl shadow-lg p-6 md:p-10">
              
              {/* LEFT SIDE – ABOUT CAFE */}
              <div>
                <h1 className="text-4xl font-bold text-sky-600 mb-4 flex items-center gap-3">
                  <CiDeliveryTruck /> About 
                </h1>
      
                <p className="text-gray-600 leading-relaxed mb-4">
                 Our service website is a one-stop platform designed to make everyday life easier and more convenient. With just a few clicks, anyone can book trusted professionals such as teachers, chefs, and haircut & styling experts directly from the comfort of their home.
                </p>
      
         
      
      <p className="text-gray-600 leading-relaxed">
        Our services include booking experienced teachers, skilled chefs,
        and professional haircut & styling experts — all delivered with trust
        and care ❤️.
      </p>
      
              </div>
      
              {/* RIGHT SIDE – CONTACT INFO */}
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">
                  Contact Us
                </h2>
      
                {/* Phone */}
                <div className="flex items-center gap-4 mb-4">
                  <FaPhoneAlt className="text-sky-500 text-xl" />
                  <p className="text-gray-700">
                    +91 XXXXX XXXXX
                  </p>
                </div>
      
                {/* Email */}
                <div className="flex items-center gap-4 mb-4">
                  <FaEnvelope className="text-sky-500 text-xl" />
                  <p className="text-gray-700">
                    EaseHub8051@email.com
                  </p>
                </div>
      
                {/* Address */}
                <div className="flex items-start gap-4 mb-6">
                  <FaMapMarkerAlt className="text-sky-500 text-xl mt-1" />
                  <p className="text-gray-700">
                    Darbhanga Engineering college, <br />
                    Mabbi, <br />
                    Darbhanga, Bihar
                  </p>
                </div>
      
                {/* Buttons */}
                <div className="flex gap-4">
                  <a
                    href="tel:+91XXXXXXXXXX"
                    className="bg-sky-500 text-white px-6 py-2 rounded-lg hover:bg-amber-600 transition"
                  >
                    Call Now
                  </a>
      
                  <a
                    href="mailto:yourcafe@email.com"
                    className="border border-sky-500 text-sky-600 px-6 py-2 rounded-lg hover:bg-amber-50 transition"
                  >
                    Email Us
                  </a>
                </div>
              </div>
      
            </div>
          </div>
    
      

    </div>

  )
}

export default Body