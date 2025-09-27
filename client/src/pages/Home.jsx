import React from 'react'
import img  from '../assets/front-theme.jpg'
import Login from './Login'
import {Star} from 'lucide-react'
const Home = () => {
  return (
    <div className='min-h-screen flex flex-col  items-center '>
      <div className=' flex justify-between  xl:gap-8 w-full p-10'>
         {/* leftside */}
          <div className='w-2/3  flex flex-row justify-between items-center bo border-gray-600 shadow-xl shadow-gray-400 rounded-xl '>
           <img src={img} alt=""  className='object-cover' />
           
           <div className='flex flex-col justify-center items-center p-10 gap-3'>

           <p className='text-3xl text-gray-600 font-bold'>
            Welcome to Store Rating app
           </p>
           <p className='text-2xl text-gray-600 font-semibold'>Your rating value us....</p>
          <div className="flex flex-row items-start justify-between gap-2">
       {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className="w-5 h-5 text-gray-500" fill='yellow' />
     ))}
   </div>
           </div>

          </div>

          <div className='h-full w-1/3 flex justify-center items-center p-10 shadow-lg shadow-gray-400 border-2 border-gray-600 rounded-lg'>
            <Login/>

          </div>
      </div>
    </div>
  )
}

export default Home
