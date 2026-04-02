import React from 'react'
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Assamese&display=swap" rel="stylesheet"></link>

 const VideoTitle = ({title, overview}) => {
  return (
    <div className='w-screen aspect-video pt-[20%] px-24 absolute text-white bg-gradient-to-r from-black '>
        <h1 className='text-5xl w-1/3 font-bold'>{title}</h1>
        <p className='text-lg py-6 w-1/3'>{overview}</p>

        <div className=''>
            <button className='bg-white  text-black p-3 mx-2 px-12 text-xl hover:bg-opacity-70 rounded-md'>
                Play
            </button>

            <button className='bg-gray-500  text-white p-3 mx-2 px-12 text-xl hover:bg-opacity-70 rounded-md'>
                More Info
            </button>
        </div>
    </div>
  )
}

export default VideoTitle;