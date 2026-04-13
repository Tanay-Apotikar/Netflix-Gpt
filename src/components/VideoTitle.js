import React from 'react'
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Assamese&display=swap" rel="stylesheet"></link>

 const VideoTitle = ({title, overview}) => {
  return (
    <div className='w-screen aspect-video pt-[20%] px-6 md:px-24 absolute text-white bg-gradient-to-r from-black '>
        <h1 className='text-2xl md:text-6xl  font-bold'>{title}</h1>
        <p className='hidden md:inline-block text-lg py-6 w-1/3'>{overview}</p>

        <div className='my-3 md:my-0'>
            <button className='bg-white  text-black py-2 md:py-3 px-4 md:px-12 text-xl hover:bg-opacity-70 rounded-md'>
                Play
            </button>

            <button className='hidden md:inline-block bg-gray-500  text-white py-3 mx-2 px-12 text-xl hover:bg-opacity-70 rounded-md'>
                More Info
            </button>
        </div>
    </div>
  )
}

export default VideoTitle;