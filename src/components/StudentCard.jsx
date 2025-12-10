import React from 'react'

function StudentCard({data}) {
    console.log(data.propshead)
  return (
    <>
      <div className='w-full  ml-15'>
            <img className='w-30' src={data.propsimg} alt="studentcard_image" />
            <h2 className='text-3xl font-bold ml-4'>{data.propshead}</h2>
            <h3 className='text-xl text-gray-500 font-semibold ml-1'>{data.propsdata}</h3>
      </div>
    </>
  )
}

export default StudentCard
