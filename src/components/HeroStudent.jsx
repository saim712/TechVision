import React from 'react'
import StudentCard from './StudentCard'
import bobks from '../assets/books.png'
import payment_card from '../assets/payment_card.png'
import student from '../assets/student.png'
import ProductCard from './ProductCard'

function HeroStudent() {
    const card_data=[
        {propsimg:bobks,propshead:"600+",propsdata:"Different Courses"},
        {propsimg:student,propshead:"700,000+",propsdata:"Students Enrolled"},
        {propsimg:payment_card,propshead:"10,000+",propsdata:"Successfull Transition"}
    ]
    
    const product_cards_data = [
  {
    img: "https://cdn.jsdelivr.net/npm/heroicons@2.0.18/24/solid/code-bracket.svg", // White on transparent
    Heading: "Learn Modern Full-Stack Development",
    para: "Master React, Node.js, TypeScript, and Next.js with hands-on projects that top companies love.",
    special:true
  },
  {
    img: "https://cdn.jsdelivr.net/npm/heroicons@2.0.18/24/solid/academic-cap.svg",
    Heading: "1-on-1 Mentorship from Industry Experts",
    para: "Get personalized guidance from developers working at Google, Microsoft, Amazon, and top startups daily."
  },
  {
    img: "https://cdn.jsdelivr.net/npm/heroicons@2.0.18/24/solid/briefcase.svg",
    Heading: "100% Job-Ready Portfolio & Placement Support",
    para: "Build 10+ real-world projects and get resume reviews, mock interviews, and direct company referrals."
  },
  {
    img: "https://cdn.jsdelivr.net/npm/heroicons@2.0.18/24/solid/video-camera.svg",
    Heading: "Live Coding & Doubt Solving 24×7",
    para: "Join daily live sessions, solve problems together, and clear every doubt instantly with teaching assistants."
  },
  {
    img: "https://cdn.jsdelivr.net/npm/heroicons@2.0.18/24/solid/users.svg",
    Heading: "Join 50,000+ Developer Community",
    para: "Collaborate, share projects, attend hackathons, and grow with the strongest developer network in the country."
  }
];


  return (
    <>
      <div className='w-full h-auto flex mb-20  md:mt-10 flex-col flex-wrap items-center gap-6'>
        <div className='flex flex-col items-center'>
            <h1 className='text-3xl font-bold text-indigo-700'>Stay curious, keep building!</h1>
            <div className='border-b-4 w-50 mt-2 mb-18 rounded border-[#2f78ed]'></div>
        </div>
        <div className='w-full flex justify-evenly items-center'>
            {card_data.map((elem,id)=>{
                return(
                    <StudentCard data={elem} key={id}/>
                )
            })}
        </div>
        <div className='flex flex-col items-center mt-30'>
            <h1 className='text-3xl font-bold text-indigo-700'>Our Services!</h1>
            <div className='border-b-4 w-50 mt-2 mb-18 rounded border-[#2f78ed]'></div>
        </div>
        <div className='flex justify-around flex-wrap align-center gap-8'>
            {
                product_cards_data.map((elem,idx)=>{
                    return(
                        <ProductCard key={idx} data={elem}/>
                    )
                })
            }
        </div>
      </div>
    </>
  )
}

export default HeroStudent
