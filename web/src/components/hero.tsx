import React from 'react'

const Hero = () => {
  return (
    <div className='h-3/4 flex flex-row  bg-[linear-gradient(to_right,rgba(239,68,68,0.75),rgba(239,68,68,0.25),transparent),url(/hero.jpg)] bg-cover p-8 rounded-lg'>
        <div className='w-1/2  flex flex-col justify-center items-start'>
            <h1 className='text-5xl font-bold'>Welcome to Best Library</h1>
            <p className='text-lg mt-4'>Your gateway to endless knowledge and adventure</p>
            <div>Not backed by YC</div>
            <button className='mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition'>Get Started</button>
        </div>
    </div>
  )
}

export default Hero