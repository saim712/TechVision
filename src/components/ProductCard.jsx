import React from 'react'

function ProductCard({data}) {
  return (
    <>
      <div className={`card mb-10 w-60 text-center h-auto p-5 rounded   border-gray-500 ${data.special?"border-2 border-gray-500 w-60 scale-110":""}`}>
        <img src={data.img} alt="" />
        <h2 className='text-2xl mt-4 mb-4 font-bold text-[#f7f7f7]'>{data.Heading}</h2>
        <p className='text-gray-600 '>{data.para}</p>
      </div>
    </>
  )
}

export default ProductCard
